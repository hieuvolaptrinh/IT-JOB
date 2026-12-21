using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;
using ITJOB_BE.Repositories;
using ITJOB_BE.Mappers;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using BCrypt.Net;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _authRepository;
        private readonly IAddressRepository _addressRepository;
        private readonly IConfiguration _configuration;

        public AuthService(
            IAuthRepository authRepository, 
            IAddressRepository addressRepository,
            IConfiguration configuration)
        {
            _authRepository = authRepository;
            _addressRepository = addressRepository;
            _configuration = configuration;
        }

        // Register user (ứng viên - role = user)
        public async Task<LoginResponse> RegisterUserAsync(RegisterRequest request)
        {
            // Kiểm tra email đã tồn tại
            if (await _authRepository.EmailExistsAsync(request.Email))
            {
                throw new Exception("Email đã được sử dụng");
            }

            // Parse DateOfBirth từ string
            DateOnly? dateOfBirth = null;
            if (!string.IsNullOrWhiteSpace(request.DateOfBirth))
            {
                if (DateOnly.TryParse(request.DateOfBirth, out var dob))
                {
                    dateOfBirth = dob;
                }
            }

            // Tạo user mới với role = user
            var user = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                Phone = request.Phone,
                Gender = string.IsNullOrWhiteSpace(request.Gender) ? null : request.Gender,
                DateOfBirth = dateOfBirth,
                Role = "user",
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            // Hash password with BCrypt
            user.Password = BCrypt.Net.BCrypt.HashPassword(request.Password);

            await _authRepository.CreateUserAsync(user);

            return new LoginResponse
            {
                User = user.ToUserResponse()
            };
        }

        // Register HR (nhà tuyển dụng - role = hr)
        public async Task<RegisterHRResponse> RegisterHRAsync(RegisterHRRequest request)
        {
            // Kiểm tra email đã tồn tại
            if (await _authRepository.EmailExistsAsync(request.Email))
            {
                throw new Exception("Email đã được sử dụng");
            }

            // Kiểm tra ward có tồn tại (nếu có WardId)
            Ward? ward = null;
            if (request.WardId > 0)
            {
                ward = await _addressRepository.GetWardByIdAsync(request.WardId);
                if (ward == null)
                {
                    throw new Exception("Quận/huyện không tồn tại");
                }
            }

            // Tạo user mới với role = employer
            // Parse DateOfBirth từ string
            DateOnly? dateOfBirth = null;
            if (!string.IsNullOrWhiteSpace(request.DateOfBirth))
            {
                if (DateOnly.TryParse(request.DateOfBirth, out var dob))
                {
                    dateOfBirth = dob;
                }
            }

            var user = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                Phone = request.Phone,
                Gender = string.IsNullOrWhiteSpace(request.Gender) ? null : request.Gender,
                DateOfBirth = dateOfBirth,
                Avatar = request.Avatar,
                CoverImage = request.CoverImage,
                Role = "employer",
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            // Hash password with BCrypt
            user.Password = BCrypt.Net.BCrypt.HashPassword(request.Password);

            // Generate tokens
            var accessToken = GenerateAccessToken(user);
            var refreshToken = GenerateRefreshToken();

            // Lưu refresh token vào database
            user.RefreshToken = refreshToken;

            // Tạo user trước
            await _authRepository.CreateUserAsync(user);

            // Tạo company
            var company = new Company
            {
                Name = request.CompanyName,
                Avatar = request.CompanyAvatar,
                CoverImage = request.CompanyCoverImage,
                Nationality = request.CompanyNationality,
                Website = request.CompanyWebsite,
                Description = request.CompanyDescription,
                FoundedYear = request.CompanyFoundedYear,
                Address = request.CompanyAddress,
                WardId = request.WardId > 0 ? request.WardId : null,
                CreatedByUserId = user.Id,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            await _authRepository.CreateCompanyAsync(company);

            // Tạo company member
            var companyMember = new CompanyMember
            {
                CompanyId = company.Id,
                UserId = user.Id,
                Status = "active",
                JoinedAt = DateTime.Now,
                CreatedAt = DateTime.Now
            };

            await _authRepository.CreateCompanyMemberAsync(companyMember);

            return new RegisterHRResponse
            {
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                User = user.ToUserResponse(),
                Company = new CompanyResponse
                {
                    Id = company.Id,
                    Name = company.Name,
                    Avatar = company.Avatar,
                    CoverImage = company.CoverImage,
                    Nationality = company.Nationality,
                    Website = company.Website,
                    Description = company.Description,
                    FoundedYear = company.FoundedYear,
                    Address = company.Address,
                    WardId = company.WardId,
                    WardName = ward?.Name,
                    ProvinceName = ward?.Province?.Name,
                    CreatedByUserId = company.CreatedByUserId,
                    CreatedAt = company.CreatedAt,
                    UpdatedAt = company.UpdatedAt
                }
            };
        }

        // Legacy register (backward compatibility)
        public async Task<LoginResponse> RegisterAsync(RegisterRequest request)
        {
            return await RegisterUserAsync(request);
        }

        public async Task<LoginResponse> LoginAsync(LoginRequest request)
        {
            try
            {
                // Tìm user theo email
                var user = await _authRepository.GetUserByEmailAsync(request.Email);
                if (user == null)
                {
                    throw new Exception("Email hoặc mật khẩu không đúng");
                }

                // Check if password is null
                if (string.IsNullOrEmpty(user.Password))
                {
                    throw new Exception("User password is not set");
                }

                // Verify password with BCrypt
                bool isPasswordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.Password);
                if (!isPasswordValid)
                {
                    throw new Exception("Email hoặc mật khẩu không đúng");
                }

                // Generate tokens
                var accessToken = GenerateAccessToken(user);
                var refreshToken = GenerateRefreshToken();

                // Lấy thời gian expire từ appsettings
                var refreshTokenExpireDays = int.Parse(_configuration["AppSettings:RefreshTokenExpireDays"] ?? "7");

                // Lưu refresh token vào database
                user.RefreshToken = refreshToken;

                await _authRepository.UpdateUserAsync(user);

                return new LoginResponse
                {
                    AccessToken = accessToken,
                    RefreshToken = refreshToken,
                    User = user.ToUserResponse()
                };
            }
            catch (Exception ex)
            {
                throw new Exception($"Login error: {ex.Message}");
            }
        }

        public async Task<LoginResponse> RefreshTokenAsync(RefreshTokenRequest request)
        {
            // Tìm user theo refresh token
            var user = await _authRepository.GetUserByRefreshTokenAsync(request.RefreshToken);


            // Generate tokens mới
            var accessToken = GenerateAccessToken(user);
            var refreshToken = GenerateRefreshToken();

            // Lấy thời gian expire từ appsettings
            var refreshTokenExpireDays = int.Parse(_configuration["AppSettings:RefreshTokenExpireDays"]);

            // Update refresh token trong database
            user.RefreshToken = refreshToken;

            await _authRepository.UpdateUserAsync(user);

            return new LoginResponse
            {
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                User = user.ToUserResponse()
            };
        }

        private string GenerateAccessToken(User user)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            
            // Read from environment variable first, then fallback to appsettings
            var secretKey = Environment.GetEnvironmentVariable("SecretKey") 
                ?? _configuration["AppSettings:SecretKey"];
            if (string.IsNullOrEmpty(secretKey))
            {
                throw new Exception("SecretKey is not configured");
            }
            
            var key = Encoding.UTF8.GetBytes(secretKey);
            
            // Lấy thời gian expire từ environment variable hoặc appsettings
            var accessTokenExpireMinutesStr = Environment.GetEnvironmentVariable("AccessTokenExpireMinutes")
                ?? _configuration["AppSettings:AccessTokenExpireMinutes"]
                ?? "60";
            var accessTokenExpireMinutes = int.Parse(accessTokenExpireMinutesStr);
            
            var issuer = Environment.GetEnvironmentVariable("Issuer") 
                ?? _configuration["AppSettings:Issuer"]
                ?? "ITJOB_API";
            var audience = Environment.GetEnvironmentVariable("Audience") 
                ?? _configuration["AppSettings:Audience"]
                ?? "ITJOB_Client";
            
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                    new Claim(ClaimTypes.Email, user.Email ?? ""),
                    new Claim(ClaimTypes.Name, user.FullName ?? ""),
                    new Claim(ClaimTypes.Role, user.Role ?? "user")
                }),
                Expires = DateTime.Now.AddMinutes(accessTokenExpireMinutes),
                Issuer = issuer,
                Audience = audience,
                SigningCredentials = new SigningCredentials(
                    new SymmetricSecurityKey(key), 
                    SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        private string GenerateRefreshToken()
        {
            var randomNumber = new byte[32];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomNumber);
            return Convert.ToBase64String(randomNumber);
        }
    }
}


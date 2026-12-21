using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        /// <summary>
        /// Đăng ký tài khoản ứng viên (role = user)
        /// </summary>
        [HttpPost("register-user")]
        public async Task<IActionResult> RegisterUser([FromBody] RegisterRequest request)
        {
            try
            {
                var response = await _authService.RegisterUserAsync(request);
                return Ok(new
                {
                    success = true,
                    message = "Đăng ký tài khoản ứng viên thành công",
                    data = response
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        /// <summary>
        /// Đăng ký tài khoản nhà tuyển dụng (role = hr)
        /// </summary>
        [HttpPost("register-hr")]
        public async Task<IActionResult> RegisterHR([FromBody] RegisterHRRequest request)
        {
            try
            {
                var response = await _authService.RegisterHRAsync(request);
                return Ok(new
                {
                    success = true,
                    message = "Đăng ký tài khoản nhà tuyển dụng thành công",
                    data = response
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        /// <summary>
        /// Đăng ký tài khoản (legacy - backward compatibility)
        /// </summary>
        

        /// <summary>
        /// Đăng nhập
        /// </summary>
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            try
            {
                var response = await _authService.LoginAsync(request);
                
                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = Request.IsHttps,  // Tự động: true cho HTTPS, false cho HTTP
                    SameSite = Request.IsHttps ? SameSiteMode.None : SameSiteMode.Lax, // None nếu HTTPS, Lax nếu HTTP
                    Expires = DateTimeOffset.UtcNow.AddDays(7),
                    Path = "/"
                };  
                Response.Cookies.Append("refreshToken", response.RefreshToken, cookieOptions);
                
                return Ok(new
                {
                    success = true,
                    message = "Đăng nhập thành công",
                    data = new
                    {
                        accessToken = response.AccessToken,
                        refreshToken = response.RefreshToken, // TẠM THỜI để test
                        user = response.User
                    }
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        /// <summary>
        /// Làm mới token
        /// </summary>
        [HttpPost("refresh-token")]
        public async Task<IActionResult> RefreshToken()
        {
            try
            {
                // Lấy refreshToken từ cookie
                if (!Request.Cookies.TryGetValue("refreshToken", out var refreshToken))
                {
                    return Unauthorized(new
                    {
                        success = false,
                        message = "Refresh token không tồn tại"
                    });
                }

                var request = new RefreshTokenRequest { RefreshToken = refreshToken };
                var response = await _authService.RefreshTokenAsync(request);
                
                // Cập nhật refreshToken mới vào cookie
                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = Request.IsHttps,  // Tự động: true cho HTTPS, false cho HTTP
                    SameSite = Request.IsHttps ? SameSiteMode.None : SameSiteMode.Lax, // None nếu HTTPS, Lax nếu HTTP
                    Expires = DateTimeOffset.UtcNow.AddDays(7),
                    Path = "/"
                };
                Response.Cookies.Append("refreshToken", response.RefreshToken, cookieOptions);
                
                return Ok(new
                {
                    success = true,
                    message = "Làm mới token thành công",
                    data = new
                    {
                        accessToken = response.AccessToken,
                        user = response.User
                    }
                });
            }
            catch (Exception ex)
            {
                return Unauthorized(new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            // Xóa refreshToken cookie
            Response.Cookies.Delete("refreshToken");
            
            return Ok(new
            {
                success = true,
                message = "Đăng xuất thành công"
            });
        }
    }
}


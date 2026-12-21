using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IAuthService
    {
        // Register user (ứng viên)
        Task<LoginResponse> RegisterUserAsync(RegisterRequest request);
        
        // Register HR (nhà tuyển dụng)
        Task<RegisterHRResponse> RegisterHRAsync(RegisterHRRequest request);
        
        // Legacy register (backward compatibility)
        Task<LoginResponse> RegisterAsync(RegisterRequest request);
        
        // Login
        Task<LoginResponse> LoginAsync(LoginRequest request);
        
        // Refresh token
        Task<LoginResponse> RefreshTokenAsync(RefreshTokenRequest request);
    }
}

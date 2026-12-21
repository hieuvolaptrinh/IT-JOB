using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IAuthRepository
    {
        Task<User?> GetUserByEmailAsync(string email);
        Task<User?> GetUserByIdAsync(int userId);
        Task<User?> GetUserByRefreshTokenAsync(string refreshToken);
        Task<User> CreateUserAsync(User user);
        Task UpdateUserAsync(User user);
        Task<bool> EmailExistsAsync(string email);
        
        // Company operations
        Task<Company> CreateCompanyAsync(Company company);
        Task<CompanyMember> CreateCompanyMemberAsync(CompanyMember companyMember);
        Task<Company?> GetCompanyByIdAsync(int companyId);
        Task<Company?> GetCompanyWithWardAsync(int companyId);
    }
}

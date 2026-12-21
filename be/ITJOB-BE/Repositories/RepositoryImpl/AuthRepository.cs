using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class AuthRepository : IAuthRepository
    {
        private readonly ITJobDbContext _context;

        public AuthRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public async Task<User?> GetUserByEmailAsync(string email)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
        }

        public async Task<User?> GetUserByIdAsync(int userId)
        {
            return await _context.Users.FindAsync(userId);
        }

        public async Task<User?> GetUserByRefreshTokenAsync(string refreshToken)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.RefreshToken == refreshToken);
        }

        public async Task<User> CreateUserAsync(User user)
        {
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return user;
        }

        public async Task UpdateUserAsync(User user)
        {
            user.UpdatedAt = DateTime.Now;
            _context.Users.Update(user);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> EmailExistsAsync(string email)
        {
            return await _context.Users.AnyAsync(u => u.Email == email);
        }

        // Company operations
        public async Task<Company> CreateCompanyAsync(Company company)
        {
            _context.Companies.Add(company);
            await _context.SaveChangesAsync();
            return company;
        }

        public async Task<CompanyMember> CreateCompanyMemberAsync(CompanyMember companyMember)
        {
            _context.CompanyMembers.Add(companyMember);
            await _context.SaveChangesAsync();
            return companyMember;
        }

        public async Task<Company?> GetCompanyByIdAsync(int companyId)
        {
            return await _context.Companies.FindAsync(companyId);
        }

        public async Task<Company?> GetCompanyWithWardAsync(int companyId)
        {
            return await _context.Companies
                .Include(c => c.CreatedByUser)
                .FirstOrDefaultAsync(c => c.Id == companyId);
        }
    }
}

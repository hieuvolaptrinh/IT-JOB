using ITJOB_BE.Data;
using ITJOB_BE.Models;
using ITJOB_BE.Services;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories
{
    public class ApplicationRepository : IApplicationRepository
    {
        private readonly ITJobDbContext _context;

        public ApplicationRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IQueryable<Application> GetAll()
        {
            // Include để lấy thông tin liên quan đến Job và User
            return _context.Applications
                           .Include(a => a.User)
                           .Include(a => a.Job)
                           .AsQueryable();
        }

        public async Task<Application> CreateAsync(Application application)
        {
            application.CreatedAt = DateTime.UtcNow;
            application.UpdatedAt = DateTime.UtcNow;
            application.Status = "pending"; // Mặc định là pending khi vừa ứng tuyển

            _context.Applications.Add(application);
            await _context.SaveChangesAsync();

            // Load lại thông tin Job và User để trả về đầy đủ
            await _context.Entry(application)
                .Reference(a => a.Job)
                .Query()
                .Include(j => j.Company)
                .LoadAsync();
            
            await _context.Entry(application)
                .Reference(a => a.User)
                .LoadAsync();

            return application;
        }

        public async Task<Application?> GetByJobAndUserAsync(int jobId, int userId)
        {
            return await _context.Applications
                .FirstOrDefaultAsync(a => a.JobId == jobId && a.UserId == userId);
        }

        public IQueryable<Application> GetByUserId(int userId)
        {
            return _context.Applications
                .Where(a => a.UserId == userId)
                .Include(a => a.Job)
                    .ThenInclude(j => j.Company)
                .OrderByDescending(a => a.CreatedAt)
                .AsQueryable();
        }

        public IQueryable<Application> GetByCompanyId(int companyId)
        {
            return _context.Applications
                .Where(a => a.Job.CompanyId == companyId)
                .Include(a => a.User)
                .Include(a => a.Job)
                    .ThenInclude(j => j.Company)
                .OrderByDescending(a => a.CreatedAt)
                .AsQueryable();
        }

        public async Task<Application?> GetByIdAsync(int jobId, int userId)
        {
            return await _context.Applications
                .Include(a => a.User)
                .Include(a => a.Job)
                    .ThenInclude(j => j.Company)
                .FirstOrDefaultAsync(a => a.JobId == jobId && a.UserId == userId);
        }

        public async Task<Application?> UpdateAsync(Application application)
        {
            var existing = await _context.Applications
                .FirstOrDefaultAsync(a => a.JobId == application.JobId && a.UserId == application.UserId);

            if (existing == null) return null;

            // Cập nhật các trường
            if (application.CvUrl != null)
                existing.CvUrl = application.CvUrl;
            
            if (application.CoverLetter != null)
                existing.CoverLetter = application.CoverLetter;
            
            if (application.Status != null)
                existing.Status = application.Status;

            existing.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            // Load lại thông tin đầy đủ
            await _context.Entry(existing)
                .Reference(a => a.Job)
                .Query()
                .Include(j => j.Company)
                .LoadAsync();
            
            await _context.Entry(existing)
                .Reference(a => a.User)
                .LoadAsync();

            return existing;
        }

        public async Task<bool> DeleteAsync(int jobId, int userId)
        {
            var application = await _context.Applications
                .FirstOrDefaultAsync(a => a.JobId == jobId && a.UserId == userId);

            if (application == null) return false;

            _context.Applications.Remove(application);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

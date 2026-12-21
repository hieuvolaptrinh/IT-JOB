using ITJOB_BE.Models;

namespace ITJOB_BE.Services
{
    public interface IApplicationRepository
    {
        IQueryable<Application> GetAll();
        Task<Application> CreateAsync(Application application);
        Task<Application?> GetByJobAndUserAsync(int jobId, int userId);
        IQueryable<Application> GetByUserId(int userId);
        IQueryable<Application> GetByCompanyId(int companyId);
        Task<Application?> GetByIdAsync(int jobId, int userId);
        Task<Application?> UpdateAsync(Application application);
        Task<bool> DeleteAsync(int jobId, int userId);
    }
}

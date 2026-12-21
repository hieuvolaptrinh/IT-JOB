using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IJobRepository
    {
        
            IQueryable<Job> GetAll();
        
        Task<Job> GetByIdAsync(int id);
        Task<Job> AddAsync(Job job);
        Task<Job> UpdateAsync(Job job);
        Task<bool> DeleteAsync(int id);
    }
}

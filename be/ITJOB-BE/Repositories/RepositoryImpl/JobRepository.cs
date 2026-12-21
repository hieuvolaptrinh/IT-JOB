using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories
{
    public class JobRepository : IJobRepository
    {
        private readonly ITJobDbContext _context;

        public JobRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IQueryable<Job> GetAll()
        {
            // Lấy danh sách job kèm thông tin công ty và skills
            return _context.Jobs
                .Include(j => j.Company)
                .Include(j => j.SkillJobs)
                    .ThenInclude(sj => sj.Skill)
                .AsQueryable();
        }

        public async Task<Job> GetByIdAsync(int id)
        {
            return await _context.Jobs
                .Include(j => j.Company)
                .Include(j => j.SkillJobs)
                    .ThenInclude(sj => sj.Skill)
                .FirstOrDefaultAsync(j => j.Id == id);
        }

        public async Task<Job> AddAsync(Job job)
        {
            _context.Jobs.Add(job);
            await _context.SaveChangesAsync();
            return job;
        }

        public async Task<Job> UpdateAsync(Job job)
        {
            _context.Jobs.Update(job);
            await _context.SaveChangesAsync();
            return job;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var job = await _context.Jobs.FindAsync(id);
            if (job == null) return false;

            // Cascade delete: Applications for this job
            var applications = _context.Applications.Where(a => a.JobId == id);
            _context.Applications.RemoveRange(applications);

            // Cascade delete: SkillJobs for this job
            var skillJobs = _context.SkillJobs.Where(sj => sj.JobId == id);
            _context.SkillJobs.RemoveRange(skillJobs);

            // Delete the job
            _context.Jobs.Remove(job);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

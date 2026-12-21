using ITJOB_BE.Data;
using ITJOB_BE.Models;
using ITJOB_BE.Repositories.RepositoryImpl;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories
{
    public class CompanyRepository : ICompanyRepository
    {
        private readonly ITJobDbContext _context;

        public CompanyRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IQueryable<Company> GetAll()
        {
            // Bao gồm các quan hệ (Jobs, Posts, Reviews, Followers)
            return _context.Companies
                .Include(c => c.Jobs)
                .Include(c => c.Posts)
                .Include(c => c.Reviews)
                .Include(c => c.Follows)
                .AsQueryable();
        }

        public Company? GetById(int id)
        {
            return _context.Companies
                .Include(c => c.Jobs)
                .Include(c => c.Posts)
                .Include(c => c.Reviews)
                .Include(c => c.Follows)
                .FirstOrDefault(c => c.Id == id);
        }

        public Company? GetByUserId(int userId)
        {
            return _context.Companies
                .Include(c => c.CompanyMembers)
                .Include(c => c.Jobs)
                .Include(c => c.Posts)
                .Include(c => c.Reviews)
                .Include(c => c.Follows)
                .FirstOrDefault(c => c.CompanyMembers.Any(cm => cm.UserId == userId));
        }

        public void Add(Company company)
        {
            _context.Companies.Add(company);
        }

        public void Update(Company company)
        {
            _context.Companies.Update(company);
        }

        public void Delete(Company company)
        {
            _context.Companies.Remove(company);
        }

        public bool SaveChanges()
        {
            return _context.SaveChanges() > 0;
        }
    }
}

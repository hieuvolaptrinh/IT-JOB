using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class ReviewRepository : IReviewRepository
    {
        private readonly ITJobDbContext _context;

        public ReviewRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public Review? GetById(int id)
        {
            return _context.Reviews
                .Include(r => r.User)
                .Include(r => r.Company)
                .FirstOrDefault(r => r.Id == id);
        }

        public IEnumerable<Review> GetByCompanyId(int companyId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Reviews
                .Include(r => r.User)
                .Include(r => r.Company)
                .Where(r => r.CompanyId == companyId)
                .OrderByDescending(r => r.CreatedAt);

            totalItems = query.Count();

            return query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public IEnumerable<Review> GetByUserId(int userId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Reviews
                .Include(r => r.User)
                .Include(r => r.Company)
                .Where(r => r.UserId == userId)
                .OrderByDescending(r => r.CreatedAt);

            totalItems = query.Count();

            return query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public Review Create(Review review)
        {
            _context.Reviews.Add(review);
            _context.SaveChanges();
            
            // Reload with navigation properties
            return GetById(review.Id)!;
        }

        public Review Update(Review review)
        {
            review.UpdatedAt = DateTime.Now;
            _context.Reviews.Update(review);
            _context.SaveChanges();
            
            // Reload with navigation properties
            return GetById(review.Id)!;
        }

        public bool Delete(int id)
        {
            var review = _context.Reviews.Find(id);
            if (review == null)
                return false;

            _context.Reviews.Remove(review);
            _context.SaveChanges();
            return true;
        }

        public bool UserHasReviewedCompany(int userId, int companyId)
        {
            return _context.Reviews.Any(r => r.UserId == userId && r.CompanyId == companyId);
        }
    }
}

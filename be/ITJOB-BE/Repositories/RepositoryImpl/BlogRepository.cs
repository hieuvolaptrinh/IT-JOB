using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class BlogRepository : IBlogRepository
    {
        private readonly ITJobDbContext _context;

        public BlogRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IEnumerable<Blog> GetAll(int pageNumber, int pageSize, out int totalItems, int? categoryId = null)
        {
            var query = IncludeCommon();

            if (categoryId.HasValue && categoryId.Value > 0)
            {
                query = query.Where(b => b.CategoryId == categoryId.Value);
            }

            totalItems = query.Count();

            return query
                .OrderByDescending(b => b.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public Blog? GetById(int id)
        {
            return IncludeCommon()
                .FirstOrDefault(b => b.Id == id);
        }

        public IEnumerable<Blog> GetByUserId(int userId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = IncludeCommon()
                .Where(b => b.UserId == userId);

            totalItems = query.Count();

            return query
                .OrderByDescending(b => b.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public void Add(Blog blog)
        {
            _context.Blogs.Add(blog);
        }

        public void Update(Blog blog)
        {
            _context.Blogs.Update(blog);
        }

        public void Delete(Blog blog)
        {
            _context.Blogs.Remove(blog);
        }

        public void SaveChanges()
        {
            _context.SaveChanges();
        }

        private IQueryable<Blog> IncludeCommon()
        {
            return _context.Blogs
                .Include(b => b.User)
                .Include(b => b.Category);
        }
    }
}

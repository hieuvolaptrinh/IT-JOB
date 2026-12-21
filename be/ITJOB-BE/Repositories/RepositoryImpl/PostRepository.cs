using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class PostRepository : IPostRepository
    {
        private readonly ITJobDbContext _context;

        public PostRepository(ITJobDbContext context)
        {
            _context = context;
        }
        public IEnumerable<Post> GetAll(int pageNumber, int pageSize, out int totalItems)
        {
            totalItems = _context.Posts.Count();

            return IncludeCommon()
                .OrderByDescending(p => p.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }
        public Post? GetById(int id)
        {
            return IncludeCommon()
                .FirstOrDefault(p => p.Id == id);
        }

        public IEnumerable<Post> GetByUserId(int userId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Posts.Where(p => p.UserId == userId);
            totalItems = query.Count();

            return IncludeCommon()
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public IEnumerable<Post> GetByCompanyId(int companyId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Posts.Where(p => p.CompanyId == companyId);
            totalItems = query.Count();

            return IncludeCommon()
                .Where(p => p.CompanyId == companyId)
                .OrderByDescending(p => p.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public void Add(Post post)
        {
            _context.Posts.Add(post);
        }

        public void Update(Post post)
        {
            post.UpdatedAt = DateTime.Now;
            _context.Posts.Update(post);
        }

        public void Delete(Post post)
        {
            _context.Posts.Remove(post);
        }

        public void SaveChanges()
        {
            _context.SaveChanges();
        }


        private IQueryable<Post> IncludeCommon()
        {
            return _context.Posts
                .Include(p => p.User)
                .Include(p => p.Company)
                .Include(p => p.Attachments)
                .Include(p => p.Interactions)
                    .ThenInclude(i => i.User)
                .Include(p => p.Interactions)
                    .ThenInclude(i => i.Attachments);
        }
    }
}

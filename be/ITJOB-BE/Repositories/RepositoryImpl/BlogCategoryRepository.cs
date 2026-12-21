using ITJOB_BE.Data;
using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class BlogCategoryRepository : IBlogCategoryRepository
    {
        private readonly ITJobDbContext _context;

        public BlogCategoryRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IEnumerable<BlogCategory> GetAll()
        {
            return _context.BlogCategories
                .OrderBy(c => c.Name)
                .ToList();
        }

        public BlogCategory? GetById(int id)
        {
            return _context.BlogCategories.Find(id);
        }

        public void Add(BlogCategory category)
        {
            _context.BlogCategories.Add(category);
        }

        public void Update(BlogCategory category)
        {
            _context.BlogCategories.Update(category);
        }

        public void Delete(BlogCategory category)
        {
            _context.BlogCategories.Remove(category);
        }

        public void SaveChanges()
        {
            _context.SaveChanges();
        }
    }
}

using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IBlogCategoryRepository
    {
        IEnumerable<BlogCategory> GetAll();
        BlogCategory? GetById(int id);
        void Add(BlogCategory category);
        void Update(BlogCategory category);
        void Delete(BlogCategory category);
        void SaveChanges();
    }
}

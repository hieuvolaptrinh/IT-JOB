using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IBlogRepository
    {
        IEnumerable<Blog> GetAll(int pageNumber, int pageSize, out int totalItems, int? categoryId = null);
        Blog? GetById(int id);
        IEnumerable<Blog> GetByUserId(int userId, int pageNumber, int pageSize, out int totalItems);
        void Add(Blog blog);
        void Update(Blog blog);
        void Delete(Blog blog);
        void SaveChanges();
    }
}

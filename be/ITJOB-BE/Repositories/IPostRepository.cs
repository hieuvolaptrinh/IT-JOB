using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IPostRepository
    {
        IEnumerable<Post> GetAll(int pageNumber, int pageSize, out int totalItems);
        Post? GetById(int id);
        IEnumerable<Post> GetByUserId(int userId, int pageNumber, int pageSize, out int totalItems);
        IEnumerable<Post> GetByCompanyId(int companyId, int pageNumber, int pageSize, out int totalItems);
        void Add(Post post);
        void Update(Post post);
        void Delete(Post post);
        void SaveChanges();
    }
}

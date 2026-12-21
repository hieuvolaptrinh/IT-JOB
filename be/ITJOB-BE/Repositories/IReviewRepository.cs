using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IReviewRepository
    {
        Review? GetById(int id);
        IEnumerable<Review> GetByCompanyId(int companyId, int pageNumber, int pageSize, out int totalItems);
        IEnumerable<Review> GetByUserId(int userId, int pageNumber, int pageSize, out int totalItems);
        Review Create(Review review);
        Review Update(Review review);
        bool Delete(int id);
        bool UserHasReviewedCompany(int userId, int companyId);
    }
}

using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IReviewService
    {
        ReviewResponse? GetById(int id);
        ResponseData<ReviewResponse> GetByCompanyId(int companyId, PaginationRequest request);
        ResponseData<ReviewResponse> GetByUserId(int userId, PaginationRequest request);
        ReviewResponse Create(int userId, CreateReviewRequest request);
        ReviewResponse? Update(int id, int userId, UpdateReviewRequest request);
        bool Delete(int id, int userId);
    }
}

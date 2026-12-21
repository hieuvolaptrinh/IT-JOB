using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IApplicationService
    {
        ResponseData<Application> GetAll(PaginationRequest request);
        Task<ApplicationResponse> CreateAsync(ApplicationRequest request);
        ResponseData<ApplicationResponse> GetByUserId(int userId, PaginationRequest request);
        ResponseData<ApplicationResponse> GetByCompanyId(int companyId, PaginationRequest request);
        Task<ApplicationResponse?> UpdateAsync(int jobId, int userId, ApplicationUpdateRequest request);
        Task<bool> DeleteAsync(int jobId, int userId);
    }

}

using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IJobService
    {
        ResponseData<JobResponse> GetAll(PaginationRequest request);
        Task<JobResponse?> GetJobByIdAsync(int id);
        Task<JobResponse> CreateJobAsync(JobRequest request, int userId);
        Task<JobResponse?> UpdateJobAsync(int id, JobRequest request);
        Task<bool> DeleteJobAsync(int id);
        List<JobTodayResponse> GetJobsToday();
        ResponseData<JobResponse> GetJobsBySkill(int skillId, PaginationRequest request);
        ResponseData<JobResponse> GetJobsByCompanyId(int companyId, PaginationRequest request);
        ResponseData<JobResponse> GetJobsByUserId(int userId, PaginationRequest request);
    }
}

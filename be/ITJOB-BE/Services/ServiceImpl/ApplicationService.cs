using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class ApplicationService : IApplicationService
    {
        private readonly IApplicationRepository _repository;

        public ApplicationService(IApplicationRepository repository)
        {
            _repository = repository;
        }

        public ResponseData<Application> GetAll(PaginationRequest request)
        {
            var query = _repository.GetAll();

            int totalItems = query.Count();
            int skip = (request.PageNumber - 1) * request.PageSize;

            var data = query
                .Skip(skip)
                .Take(request.PageSize)
                .ToList();

            return new ResponseData<Application>(data, totalItems, request.PageNumber, request.PageSize);
        }

        public async Task<ApplicationResponse> CreateAsync(ApplicationRequest request)
        {
            // Kiểm tra xem user đã ứng tuyển vào job này chưa
            var existingApplication = await _repository.GetByJobAndUserAsync(request.JobId, request.UserId);
            if (existingApplication != null)
            {
                throw new InvalidOperationException("Bạn đã ứng tuyển vào công việc này rồi");
            }

            // Tạo application mới
            var application = new Application
            {
                JobId = request.JobId,
                UserId = request.UserId,
                CvUrl = request.CvUrl,
                CoverLetter = request.CoverLetter
            };

            var createdApplication = await _repository.CreateAsync(application);

            // Map sang ApplicationResponse
            return new ApplicationResponse
            {
                JobId = createdApplication.JobId,
                UserId = createdApplication.UserId,
                CvUrl = createdApplication.CvUrl,
                CoverLetter = createdApplication.CoverLetter,
                Status = createdApplication.Status,
                CreatedAt = createdApplication.CreatedAt,
                UpdatedAt = createdApplication.UpdatedAt,
                JobTitle = createdApplication.Job?.Title,
                CompanyName = createdApplication.Job?.Company?.Name,
                UserFullName = createdApplication.User?.FullName,
                UserEmail = createdApplication.User?.Email
            };
        }

        public ResponseData<ApplicationResponse> GetByUserId(int userId, PaginationRequest request)
        {
            var query = _repository.GetByUserId(userId);

            int totalItems = query.Count();
            int skip = (request.PageNumber - 1) * request.PageSize;

            var applications = query
                .Skip(skip)
                .Take(request.PageSize)
                .ToList();

            var data = applications.Select(app => new ApplicationResponse
            {
                JobId = app.JobId,
                UserId = app.UserId,
                CvUrl = app.CvUrl,
                CoverLetter = app.CoverLetter,
                Status = app.Status,
                CreatedAt = app.CreatedAt,
                UpdatedAt = app.UpdatedAt,
                JobTitle = app.Job?.Title,
                CompanyName = app.Job?.Company?.Name,
                CompanyLogo = app.Job?.Company?.Avatar,
                UserFullName = app.User?.FullName,
                UserEmail = app.User?.Email
            }).ToList();

            return new ResponseData<ApplicationResponse>(data, totalItems, request.PageNumber, request.PageSize);
        }

        public ResponseData<ApplicationResponse> GetByCompanyId(int companyId, PaginationRequest request)
        {
            var query = _repository.GetByCompanyId(companyId);

            int totalItems = query.Count();
            int skip = (request.PageNumber - 1) * request.PageSize;

            var applications = query
                .Skip(skip)
                .Take(request.PageSize)
                .ToList();

            var data = applications.Select(app => new ApplicationResponse
            {
                JobId = app.JobId,
                UserId = app.UserId,
                CvUrl = app.CvUrl,
                CoverLetter = app.CoverLetter,
                Status = app.Status,
                CreatedAt = app.CreatedAt,
                UpdatedAt = app.UpdatedAt,
                JobTitle = app.Job?.Title,
                CompanyName = app.Job?.Company?.Name,
                UserFullName = app.User?.FullName,
                UserEmail = app.User?.Email
            }).ToList();

            return new ResponseData<ApplicationResponse>(data, totalItems, request.PageNumber, request.PageSize);
        }

        public async Task<ApplicationResponse?> UpdateAsync(int jobId, int userId, ApplicationUpdateRequest request)
        {
            // Lấy application hiện tại
            var existing = await _repository.GetByIdAsync(jobId, userId);
            if (existing == null)
            {
                return null;
            }

            // Tạo object Application với các giá trị cần update
            var applicationToUpdate = new Application
            {
                JobId = jobId,
                UserId = userId,
                CvUrl = request.CvUrl,
                CoverLetter = request.CoverLetter,
                Status = request.Status
            };

            var updatedApplication = await _repository.UpdateAsync(applicationToUpdate);

            if (updatedApplication == null) return null;

            return new ApplicationResponse
            {
                JobId = updatedApplication.JobId,
                UserId = updatedApplication.UserId,
                CvUrl = updatedApplication.CvUrl,
                CoverLetter = updatedApplication.CoverLetter,
                Status = updatedApplication.Status,
                CreatedAt = updatedApplication.CreatedAt,
                UpdatedAt = updatedApplication.UpdatedAt,
                JobTitle = updatedApplication.Job?.Title,
                CompanyName = updatedApplication.Job?.Company?.Name,
                UserFullName = updatedApplication.User?.FullName,
                UserEmail = updatedApplication.User?.Email
            };
        }

        public async Task<bool> DeleteAsync(int jobId, int userId)
        {
            return await _repository.DeleteAsync(jobId, userId);
        }
    }

}

using ITJOB_BE.Models;
using ITJOB_BE.Repositories;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Data;

namespace ITJOB_BE.Services
{
    public class JobService : IJobService
    {
        private readonly IJobRepository _jobRepository;
        private readonly IUserRepository _userRepository;
        private readonly ITJobDbContext _context;

        public JobService(IJobRepository jobRepository, IUserRepository userRepository, ITJobDbContext context)
        {
            _jobRepository = jobRepository;
            _userRepository = userRepository;
            _context = context;
        }

        public ResponseData<JobResponse> GetAll(PaginationRequest request)
        {
            var query = _jobRepository.GetAll();

            int total = query.Count();
            var data = query.Skip((request.PageNumber - 1) * request.PageSize)
                            .Take(request.PageSize)
                            .Select(j => new JobResponse
                            {
                                Id = j.Id,
                                Title = j.Title ?? string.Empty,
                                Description = j.Description,
                                Type = j.Type ?? string.Empty,
                                Quantity = j.Quantity ?? 0,
                                Status = j.Status ?? "open",
                                Deadline = j.Deadline,
                                CreatedAt = j.CreatedAt ?? DateTime.Now,
                                Company = j.Company != null ? new JobCompanyResponse
                                {
                                    Id = j.Company.Id,
                                    Name = j.Company.Name,
                                    Avatar = j.Company.Avatar,
                                    Website = j.Company.Website,
                                    Address = j.Company.Address,

                                } : null,
                                Skills = j.SkillJobs.Select(sj => new JobSkillResponse
                                {
                                    Id = sj.Skill.Id,
                                    Name = sj.Skill.Name
                                }).ToList()
                            }).ToList();

            return new ResponseData<JobResponse>(data, total, request.PageNumber, request.PageSize);
        }

        public async Task<JobResponse?> GetJobByIdAsync(int id)
        {
            var j = await _jobRepository.GetByIdAsync(id);
            if (j == null) return null;

            return new JobResponse
            {
                Id = j.Id,
                Title = j.Title ?? string.Empty,
                Description = j.Description,
                Type = j.Type ?? string.Empty,
                Quantity = j.Quantity ?? 0,
                Status = j.Status ?? "open",
                Deadline = j.Deadline,
                CreatedAt = j.CreatedAt ?? DateTime.Now,
                Company = j.Company != null ? new JobCompanyResponse
                {
                    Id = j.Company.Id,
                    Name = j.Company.Name,
                    Avatar = j.Company.Avatar,
                    Website = j.Company.Website,
                    Address = j.Company.Address,
                } : null,
                Skills = j.SkillJobs.Select(sj => new JobSkillResponse
                {
                    Id = sj.Skill.Id,
                    Name = sj.Skill.Name
                }).ToList()
            };
        }

        public ResponseData<JobResponse> GetJobsByCompanyId(int companyId, PaginationRequest request)
        {
            var query = _jobRepository.GetAll()
                .Where(j => j.CompanyId == companyId);

            int total = query.Count();
            var data = query.Skip((request.PageNumber - 1) * request.PageSize)
                            .Take(request.PageSize)
                            .Select(j => new JobResponse
                            {
                                Id = j.Id,
                                Title = j.Title ?? string.Empty,
                                Description = j.Description,
                                Type = j.Type ?? string.Empty,
                                Quantity = j.Quantity ?? 0,
                                Status = j.Status ?? "open",
                                Deadline = j.Deadline,
                                CreatedAt = j.CreatedAt ?? DateTime.Now,
                                Company = j.Company != null ? new JobCompanyResponse
                                {
                                    Id = j.Company.Id,
                                    Name = j.Company.Name,
                                    Avatar = j.Company.Avatar,
                                    Website = j.Company.Website,
                                    Address = j.Company.Address,
                                } : null,
                                Skills = j.SkillJobs.Select(sj => new JobSkillResponse
                                {
                                    Id = sj.Skill.Id,
                                    Name = sj.Skill.Name
                                }).ToList()
                            }).ToList();

            return new ResponseData<JobResponse>(data, total, request.PageNumber, request.PageSize);
        }


        public async Task<JobResponse> CreateJobAsync(JobRequest request, int userId)
        {
            // Kiểm tra user có role employer không
            var user = _userRepository.GetById(userId);
            if (user == null)
            {
                throw new Exception("User not found");
            }

            if (user.Role != "employer")
            {
                throw new UnauthorizedAccessException("Only employers can create jobs");
            }

            // Lấy companyId từ CompanyMembers
            var companyMember = _context.CompanyMembers
                .FirstOrDefault(cm => cm.UserId == userId && cm.Status == "active");

            if (companyMember == null)
            {
                throw new Exception("User is not a member of any company");
            }

            // Chuẩn hóa type value
            string normalizedType = "full-time";
            if (!string.IsNullOrEmpty(request.Type))
            {
                var typeValue = request.Type.ToLower().Replace(" ", "-").Trim();
                if (typeValue == "part-time" || typeValue == "parttime")
                {
                    normalizedType = "part-time";
                }
                else if (typeValue == "full-time" || typeValue == "fulltime")
                {
                    normalizedType = "full-time";
                }
            }

            var job = new Job
            {
                CompanyId = companyMember.CompanyId,
                Title = request.Title,
                Description = request.Description,
                Type = normalizedType,
                Quantity = request.Quantity > 0 ? request.Quantity : 1,
                Deadline = request.Deadline,
                Status = "open",
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            await _jobRepository.AddAsync(job);
            return await GetJobByIdAsync(job.Id);
        }

        public async Task<JobResponse?> UpdateJobAsync(int id, JobRequest request)
        {
            var job = await _jobRepository.GetByIdAsync(id);
            if (job == null) return null;

            job.Title = request.Title;
            job.Description = request.Description;
            job.Type = request.Type;
            job.Quantity = request.Quantity;
            job.Deadline = request.Deadline;
            job.Status = request.Status ?? job.Status;
            job.UpdatedAt = DateTime.Now;

            await _jobRepository.UpdateAsync(job);
            return await GetJobByIdAsync(job.Id);
        }

        public async Task<bool> DeleteJobAsync(int id)
        {
            return await _jobRepository.DeleteAsync(id);
        }

        public List<JobTodayResponse> GetJobsToday()
        {
            var today = DateTime.Today;
            
            return _jobRepository.GetAll()
                .Where(j => j.CreatedAt.HasValue && j.CreatedAt.Value.Date == today && j.Status == "open")
                .OrderByDescending(j => j.CreatedAt)
                .Select(j => new JobTodayResponse
                {
                    Id = j.Id,
                    CompanyId = j.Company.Id,
                    Company = j.Company.Name,
                    CompanyDescription = j.Company.Description ?? string.Empty,
                    Logo = j.Company.Avatar ?? string.Empty,
                    CoverImage = j.Company.CoverImage ?? string.Empty,
                    Position = j.Title,
                    Skills = j.SkillJobs.Select(sj => sj.Skill.Name).ToList()
                })
                .ToList();
        }

        public ResponseData<JobResponse> GetJobsBySkill(int skillId, PaginationRequest request)
        {
            var query = _jobRepository.GetAll()
                .Where(j => j.SkillJobs.Any(sj => sj.SkillId == skillId) && j.Status == "open")
                .OrderByDescending(j => j.CreatedAt);

            int total = query.Count();
            var data = query.Skip((request.PageNumber - 1) * request.PageSize)
                            .Take(request.PageSize)
                            .Select(j => new JobResponse
                            {
                                Id = j.Id,
                                Title = j.Title ?? string.Empty,
                                Description = j.Description,
                                Type = j.Type ?? string.Empty,
                                Quantity = j.Quantity ?? 0,
                                Status = j.Status ?? "open",
                                Deadline = j.Deadline,
                                CreatedAt = j.CreatedAt ?? DateTime.Now,
                                Company = j.Company != null ? new JobCompanyResponse
                                {
                                    Id = j.Company.Id,
                                    Name = j.Company.Name,
                                    Avatar = j.Company.Avatar,
                                    Website = j.Company.Website,
                                    Address = j.Company.Address,
                                } : null,
                                Skills = j.SkillJobs.Select(sj => new JobSkillResponse
                                {
                                    Id = sj.Skill.Id,
                                    Name = sj.Skill.Name
                                }).ToList()
                            }).ToList();

            return new ResponseData<JobResponse>(data, total, request.PageNumber, request.PageSize);
        }

        public ResponseData<JobResponse> GetJobsByUserId(int userId, PaginationRequest request)
        {
            // Kiểm tra user có tồn tại không
            var user = _userRepository.GetById(userId);
            if (user == null)
            {
                throw new Exception("User not found");
            }

            // Kiểm tra user có role employer không
            if (user.Role != "employer")
            {
                throw new UnauthorizedAccessException("Only employers can view their jobs");
            }

            // Lấy companyId từ CompanyMembers
            var companyMember = _context.CompanyMembers
                .FirstOrDefault(cm => cm.UserId == userId && cm.Status == "active");

            if (companyMember == null)
            {
                throw new Exception("User is not a member of any company");
            }

            // Gọi service GetJobsByCompanyId đã có sẵn
            return GetJobsByCompanyId(companyMember.CompanyId, request);
        }
    }
}

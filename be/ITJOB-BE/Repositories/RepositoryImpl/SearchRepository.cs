using ITJOB_BE.Data;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories
{
    public class SearchRepository : ISearchRepository
    {
        private readonly ITJobDbContext _context;

        public SearchRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public async Task<SearchResponse> SearchAsync(SearchRequest request)
        {
            var keyword = request.Keyword?.Trim() ?? "";
            var response = new SearchResponse
            {
                PageNumber = request.PageNumber,
                PageSize = request.PageSize
            };

            if (string.IsNullOrWhiteSpace(keyword))
            {
                response.Message = "Vui lòng nhập từ khóa tìm kiếm";
                return response;
            }

            // Pattern cho LIKE search (không phân biệt hoa thường)
            var searchPattern = $"%{keyword}%";
            var skip = (request.PageNumber - 1) * request.PageSize;

            // BƯỚC 1: Kiểm tra xem có Skill nào match không
            var matchedSkills = await _context.Skills
                .Where(s => EF.Functions.Like(s.Name, searchPattern))
                .ToListAsync();

            if (matchedSkills.Any())
            {
                // Tìm thấy Skill → Trả về Jobs có Skill đó
                var skillIds = matchedSkills.Select(s => s.Id).ToList();
                
                var jobsWithSkill = await _context.Jobs
                    .Include(j => j.Company)
                    .Include(j => j.SkillJobs)
                        .ThenInclude(sj => sj.Skill)
                    .Where(j => j.SkillJobs.Any(sj => skillIds.Contains(sj.SkillId)))
                    .OrderByDescending(j => j.CreatedAt)
                    .Skip(skip)
                    .Take(request.PageSize)
                    .Select(j => new JobSearchResult
                    {
                        Id = j.Id,
                        Title = j.Title,
                        Description = j.Description,
                        Type = j.Type,
                        Deadline = j.Deadline,
                        Status = j.Status,
                        Company = new CompanyInfo
                        {
                            Id = j.Company.Id,
                            Name = j.Company.Name,
                            Avatar = j.Company.Avatar
                        },
                        Skills = j.SkillJobs.Select(sj => sj.Skill.Name).ToList()
                    })
                    .ToListAsync();

                var totalJobsWithSkill = await _context.Jobs
                    .Where(j => j.SkillJobs.Any(sj => skillIds.Contains(sj.SkillId)))
                    .CountAsync();

                response.SearchType = "skill";
                response.Jobs = jobsWithSkill;
                response.TotalResults = totalJobsWithSkill;
                response.Message = $"Tìm thấy {totalJobsWithSkill} công việc với kỹ năng: {string.Join(", ", matchedSkills.Select(s => s.Name))}";
                return response;
            }

            // BƯỚC 2: Kiểm tra xem có Company nào match không
            var matchedCompanies = await _context.Companies
                .Include(c => c.Jobs)
                .Where(c => 
                    EF.Functions.Like(c.Name, searchPattern) ||
                    (c.Description != null && EF.Functions.Like(c.Description, searchPattern)) ||
                    (c.Address != null && EF.Functions.Like(c.Address, searchPattern))
                )
                .OrderBy(c => c.Name)
                .Skip(skip)
                .Take(request.PageSize)
                .Select(c => new CompanySearchResult
                {
                    Id = c.Id,
                    Name = c.Name,
                    Avatar = c.Avatar,
                    Description = c.Description,
                    Address = c.Address,
                    JobCount = c.Jobs.Count
                })
                .ToListAsync();

            if (matchedCompanies.Any())
            {
                // Tìm thấy Company → Trả về danh sách Companies
                var totalCompanies = await _context.Companies
                    .Where(c => 
                        EF.Functions.Like(c.Name, searchPattern) ||
                        (c.Description != null && EF.Functions.Like(c.Description, searchPattern)) ||
                        (c.Address != null && EF.Functions.Like(c.Address, searchPattern))
                    )
                    .CountAsync();

                response.SearchType = "company";
                response.Companies = matchedCompanies;
                response.TotalResults = totalCompanies;
                response.Message = $"Tìm thấy {totalCompanies} công ty";
                return response;
            }

            // BƯỚC 3: Tìm kiếm Jobs theo Title hoặc Description
            var matchedJobs = await _context.Jobs
                .Include(j => j.Company)
                .Include(j => j.SkillJobs)
                    .ThenInclude(sj => sj.Skill)
                .Where(j => 
                    EF.Functions.Like(j.Title, searchPattern) ||
                    (j.Description != null && EF.Functions.Like(j.Description, searchPattern))
                )
                .OrderByDescending(j => j.CreatedAt)
                .Skip(skip)
                .Take(request.PageSize)
                .Select(j => new JobSearchResult
                {
                    Id = j.Id,
                    Title = j.Title,
                    Description = j.Description,
                    Type = j.Type,
                    Deadline = j.Deadline,
                    Status = j.Status,
                    Company = new CompanyInfo
                    {
                        Id = j.Company.Id,
                        Name = j.Company.Name,
                        Avatar = j.Company.Avatar
                    },
                    Skills = j.SkillJobs.Select(sj => sj.Skill.Name).ToList()
                })
                .ToListAsync();

            if (matchedJobs.Any())
            {
                var totalJobs = await _context.Jobs
                    .Where(j => 
                        EF.Functions.Like(j.Title, searchPattern) ||
                        (j.Description != null && EF.Functions.Like(j.Description, searchPattern))
                    )
                    .CountAsync();

                response.SearchType = "job";
                response.Jobs = matchedJobs;
                response.TotalResults = totalJobs;
                response.Message = $"Tìm thấy {totalJobs} công việc";
                return response;
            }

            // BƯỚC 4: Không tìm thấy kết quả nào
            response.SearchType = "none";
            response.Message = $"Không tìm thấy kết quả nào cho từ khóa: {keyword}";
            response.TotalResults = 0;
            
            return response;
        }
    }
}

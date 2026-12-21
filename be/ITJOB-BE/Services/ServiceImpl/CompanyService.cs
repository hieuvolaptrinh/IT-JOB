using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Repositories.RepositoryImpl;
using ITJOB_BE.Services.ServiceImpl;
using ITJOB_BE.Data;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Services
{
    public class CompanyService : ICompanyService
    {
        private readonly ICompanyRepository _repository;
        private readonly ICloudinaryService _cloudinaryService;
        private readonly ITJobDbContext _context;

        public CompanyService(ICompanyRepository repository, ICloudinaryService cloudinaryService, ITJobDbContext context)
        {
            _repository = repository;
            _cloudinaryService = cloudinaryService;
            _context = context;
        }

        public ResponseData<Company> GetCompanies(PaginationRequest pagination)
        {
            var query = _repository.GetAll().OrderByDescending(c => c.CreatedAt);

            int totalItems = query.Count();
            var data = query
                .Skip((pagination.PageNumber - 1) * pagination.PageSize)
                .Take(pagination.PageSize)
                .ToList();

            return new ResponseData<Company>(data, totalItems, pagination.PageNumber, pagination.PageSize);
        }

        public ResponseData<CompanyLogoResponse> GetCompanyLogos(PaginationRequest pagination)
        {
            var query = _repository.GetAll().OrderByDescending(c => c.CreatedAt);

            int totalItems = query.Count();
            var data = query
                .Skip((pagination.PageNumber - 1) * pagination.PageSize)
                .Take(pagination.PageSize)
                .Select(c => new CompanyLogoResponse
                {
                    Id = c.Id,
                    Name = c.Name,
                    Avatar = c.Avatar
                })
                .ToList();

            return new ResponseData<CompanyLogoResponse>(data, totalItems, pagination.PageNumber, pagination.PageSize);
        }

        public Company? GetCompanyById(int id)
        {
            return _repository.GetById(id);
        }

        public Company CreateCompany(Company company)
        {
            company.CreatedAt = DateTime.Now;
            company.UpdatedAt = DateTime.Now;

            _repository.Add(company);
            _repository.SaveChanges();
            return company;
        }

        public Company UpdateCompany(int id, Company updated)
        {
            var existing = _repository.GetById(id);
            if (existing == null)
                throw new Exception("Company not found");

            existing.Name = updated.Name;
            existing.Avatar = updated.Avatar;
            existing.CoverImage = updated.CoverImage;
            existing.Nationality = updated.Nationality;
            existing.Website = updated.Website;
            existing.Description = updated.Description;
            existing.FoundedYear = updated.FoundedYear;
            existing.UpdatedAt = DateTime.Now;

            _repository.Update(existing);
            _repository.SaveChanges();
            return existing;
        }

        public bool DeleteCompany(int id)
        {
            var existing = _repository.GetById(id);
            if (existing == null) return false;

            // Cascade delete in order:
            // 1. Delete Applications for all jobs of this company
            var jobIds = _context.Jobs.Where(j => j.CompanyId == id).Select(j => j.Id).ToList();
            var applications = _context.Applications.Where(a => jobIds.Contains(a.JobId));
            _context.Applications.RemoveRange(applications);

            // 2. Delete SkillJobs for all jobs of this company
            var skillJobs = _context.SkillJobs.Where(sj => jobIds.Contains(sj.JobId));
            _context.SkillJobs.RemoveRange(skillJobs);

            // 3. Delete Jobs
            var jobs = _context.Jobs.Where(j => j.CompanyId == id);
            _context.Jobs.RemoveRange(jobs);

            // 4. Delete Posts (with Attachments and Interactions)
            var postIds = _context.Posts.Where(p => p.CompanyId == id).Select(p => p.Id).ToList();
            var postInteractions = _context.Interactions.Where(i => postIds.Contains(i.PostId));
            _context.Interactions.RemoveRange(postInteractions);
            var postAttachments = _context.Attachments.Where(a => a.PostId != null && postIds.Contains(a.PostId.Value));
            _context.Attachments.RemoveRange(postAttachments);
            var posts = _context.Posts.Where(p => p.CompanyId == id);
            _context.Posts.RemoveRange(posts);

            // 5. Delete Follows
            var follows = _context.Follows.Where(f => f.CompanyId == id);
            _context.Follows.RemoveRange(follows);

            // 6. Delete Reviews
            var reviews = _context.Reviews.Where(r => r.CompanyId == id);
            _context.Reviews.RemoveRange(reviews);

            // 7. Delete CompanyMembers
            var companyMembers = _context.CompanyMembers.Where(cm => cm.CompanyId == id);
            _context.CompanyMembers.RemoveRange(companyMembers);

            // 8. Delete Company
            _repository.Delete(existing);
            return _repository.SaveChanges();
        }

        // ===== HR Company Management Methods =====

        public Company? GetCompanyByUserId(int userId)
        {
            return _repository.GetByUserId(userId);
        }

        public async Task<string> UploadCompanyAvatarAsync(int companyId, IFormFile file)
        {
            var company = _repository.GetById(companyId);
            if (company == null)
                throw new Exception("Company not found");

            // Delete old avatar if exists
            if (!string.IsNullOrEmpty(company.Avatar))
            {
                var oldPublicId = CloudinaryService.GetPublicIdFromUrl(company.Avatar);
                if (!string.IsNullOrEmpty(oldPublicId))
                {
                    await _cloudinaryService.DeleteImageAsync(oldPublicId);
                }
            }

            // Upload new avatar
            var avatarUrl = await _cloudinaryService.UploadImageAsync(file, "itjob/company-avatars");

            // Update company
            company.Avatar = avatarUrl;
            company.UpdatedAt = DateTime.Now;
            _repository.Update(company);
            _repository.SaveChanges();

            return avatarUrl;
        }

        public async Task<string> UploadCompanyCoverImageAsync(int companyId, IFormFile file)
        {
            var company = _repository.GetById(companyId);
            if (company == null)
                throw new Exception("Company not found");

            // Delete old cover image if exists
            if (!string.IsNullOrEmpty(company.CoverImage))
            {
                var oldPublicId = CloudinaryService.GetPublicIdFromUrl(company.CoverImage);
                if (!string.IsNullOrEmpty(oldPublicId))
                {
                    await _cloudinaryService.DeleteImageAsync(oldPublicId);
                }
            }

            // Upload new cover image
            var coverUrl = await _cloudinaryService.UploadImageAsync(file, "itjob/company-covers");

            // Update company
            company.CoverImage = coverUrl;
            company.UpdatedAt = DateTime.Now;
            _repository.Update(company);
            _repository.SaveChanges();

            return coverUrl;
        }

        public async Task<Company> UpdateCompanyFullAsync(int companyId, CompanyUpdateRequest request)
        {
            var company = _repository.GetById(companyId);
            if (company == null)
                throw new Exception("Company not found");

            // Update all fields
            company.Name = request.Name;
            company.Nationality = request.Nationality;
            company.Website = request.Website;
            company.Description = request.Description;
            company.FoundedYear = request.FoundedYear;
            company.Address = request.Address;
            company.WardId = request.WardId;
            company.UpdatedAt = DateTime.Now;

            _repository.Update(company);
            _repository.SaveChanges();

            return await Task.FromResult(company);
        }
    }
}

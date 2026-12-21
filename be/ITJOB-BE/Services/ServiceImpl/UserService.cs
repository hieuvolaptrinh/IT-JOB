using ITJOB_BE.Models;
using ITJOB_BE.Repositories;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Mappers;
using ITJOB_BE.Data;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly ICloudinaryService _cloudinaryService;
        private readonly ITJobDbContext _context;

        public UserService(IUserRepository userRepository, ICloudinaryService cloudinaryService, ITJobDbContext context)
        {
            _userRepository = userRepository;
            _cloudinaryService = cloudinaryService;
            _context = context;
        }

        public ResponseData<UserResponse> GetAllUsers(PaginationRequest request)
        {
            var users = _userRepository.GetAll(request.PageNumber, request.PageSize, out int totalItems);
            var userResponses = users.Select(u => u.ToUserResponse()).ToList();
            
            return new ResponseData<UserResponse>(
                userResponses,
                totalItems,
                request.PageNumber,
                request.PageSize
            );
        }

        public UserResponse? GetUserById(int id)
        {
            var user = _userRepository.GetById(id);
            return user?.ToUserResponse();
        }

        public UserResponse? UpdateUser(int id, UserUpdateRequest request)
        {
            var user = _userRepository.GetById(id);
            if (user == null)
                return null;

            // Map request to user properties
            if (!string.IsNullOrEmpty(request.FullName))
                user.FullName = request.FullName;
            if (!string.IsNullOrEmpty(request.Phone))
                user.Phone = request.Phone;
            if (!string.IsNullOrEmpty(request.Gender))
                user.Gender = request.Gender;
            if (request.DateOfBirth.HasValue)
                user.DateOfBirth = request.DateOfBirth;

            _userRepository.Update(user);
            _userRepository.SaveChanges();

            return user.ToUserResponse();
        }

        public async Task<UserResponse?> UpdateAvatar(int id, IFormFile file)
        {
            var user = _userRepository.GetById(id);
            if (user == null)
                return null;

            // Delete old avatar from cloud if exists
            if (!string.IsNullOrEmpty(user.Avatar))
            {
                var publicId = CloudinaryService.GetPublicIdFromUrl(user.Avatar);
                if (!string.IsNullOrEmpty(publicId))
                    await _cloudinaryService.DeleteImageAsync(publicId);
            }

            // Upload new avatar
            var avatarUrl = await _cloudinaryService.UploadImageAsync(file, "itjob/avatars");
            user.Avatar = avatarUrl;

            _userRepository.Update(user);
            _userRepository.SaveChanges();

            return user.ToUserResponse();
        }

        public async Task<UserResponse?> UpdateCoverImage(int id, IFormFile file)
        {
            var user = _userRepository.GetById(id);
            if (user == null)
                return null;

            // Delete old cover image from cloud if exists
            if (!string.IsNullOrEmpty(user.CoverImage))
            {
                var publicId = CloudinaryService.GetPublicIdFromUrl(user.CoverImage);
                if (!string.IsNullOrEmpty(publicId))
                    await _cloudinaryService.DeleteImageAsync(publicId);
            }

            // Upload new cover image
            var coverUrl = await _cloudinaryService.UploadImageAsync(file, "itjob/covers");
            user.CoverImage = coverUrl;

            _userRepository.Update(user);
            _userRepository.SaveChanges();

            return user.ToUserResponse();
        }

        public async Task<UserResponse?> UpdateCV(int id, IFormFile file)
        {
            var user = _userRepository.GetById(id);
            if (user == null)
                return null;

            // Delete old CV from cloud if exists
            if (!string.IsNullOrEmpty(user.CvUrl))
            {
                var publicId = CloudinaryService.GetPublicIdFromUrl(user.CvUrl);
                if (!string.IsNullOrEmpty(publicId))
                    await _cloudinaryService.DeleteFileAsync(publicId);
            }

            // Upload new CV
            var cvUrl = await _cloudinaryService.UploadFileAsync(file, "itjob/cvs");
            user.CvUrl = cvUrl;

            _userRepository.Update(user);
            _userRepository.SaveChanges();

            return user.ToUserResponse();
        }

        public bool ChangePassword(int id, string currentPassword, string newPassword)
        {
            var user = _userRepository.GetById(id);
            if (user == null)
                return false;

            // Verify current password
            bool isCurrentPasswordValid = BCrypt.Net.BCrypt.Verify(currentPassword, user.Password);
            if (!isCurrentPasswordValid)
                return false;

            // Hash new password
            user.Password = BCrypt.Net.BCrypt.HashPassword(newPassword);

            _userRepository.Update(user);
            return _userRepository.SaveChanges();
        }

        public ResponseData<Application> GetUserApplications(int userId, PaginationRequest request)
        {
            var applications = _userRepository.GetUserApplications(
                userId, 
                request.PageNumber, 
                request.PageSize, 
                out int totalItems
            );

            return new ResponseData<Application>(
                applications.ToList(),
                totalItems,
                request.PageNumber,
                request.PageSize
            );
        }

        public IEnumerable<Skill> GetUserSkills(int userId)
        {
            return _userRepository.GetUserSkills(userId);
        }

        public bool AddUserSkill(int userId, int skillId)
        {
            return _userRepository.AddUserSkill(userId, skillId);
        }

        public bool RemoveUserSkill(int userId, int skillId)
        {
            return _userRepository.RemoveUserSkill(userId, skillId);
        }

        public ResponseData<PostResponse> GetUserPosts(int userId, PaginationRequest request)
        {
            var posts = _userRepository.GetUserPosts(
                userId,
                request.PageNumber,
                request.PageSize,
                out int totalItems
            );

            var postResponses = posts.Select(p => new PostResponse
            {
                Id = p.Id,
                Content = p.Content ?? string.Empty,
                CreatedAt = p.CreatedAt ?? DateTime.Now,
                UpdatedAt = p.UpdatedAt ?? DateTime.Now,
                User = p.User != null ? new PostResponse.UserResponse
                {
                    Id = p.User.Id,
                    FullName = p.User.FullName,
                    Avatar = p.User.Avatar ?? string.Empty
                } : null,
                Company = p.Company != null ? new PostResponse.CompanyResponse
                {
                    Id = p.Company.Id,
                    Name = p.Company.Name,
                    Avatar = p.Company.Avatar ?? string.Empty,
                    Address = p.Company.Address ?? string.Empty
                } : null,
                Attachments = p.Attachments.Select(a => new AttachmentResponse
                {
                    Id = a.Id,
                    FileUrl = a.FileUrl,
                    FileType = a.FileType ?? "image"
                }).ToList(),
                Interaction = new InteractionResponse
                {
                    TotalLikes = p.Interactions?.Count(i => i.IsLiked == true) ?? 0,
                    TotalComments = p.Interactions?.Count(i => !string.IsNullOrEmpty(i.Content)) ?? 0,
                    Comments = p.Interactions?
                        .Where(i => !string.IsNullOrEmpty(i.Content))
                        .OrderByDescending(i => i.CreatedAt)
                        .Take(3)
                        .Select(i => new InteractionResponse.CommentResponse
                        {
                            Id = i.Id,
                            Content = i.Content ?? string.Empty,
                            CreatedAt = i.CreatedAt ?? DateTime.Now,
                            User = new PostResponse.UserResponse
                            {
                                Id = i.User.Id,
                                FullName = i.User.FullName,
                                Avatar = i.User.Avatar ?? string.Empty
                            }
                        }).ToList() ?? new List<InteractionResponse.CommentResponse>()
                }
            }).ToList();

            return new ResponseData<PostResponse>(
                postResponses,
                totalItems,
                request.PageNumber,
                request.PageSize
            );
        }

        public ResponseData<AttachmentResponse> GetUserMedia(int userId, PaginationRequest request)
        {
            var attachments = _userRepository.GetUserMedia(
                userId,
                request.PageNumber,
                request.PageSize,
                out int totalItems
            );

            var attachmentResponses = attachments.Select(a => new AttachmentResponse
            {
                Id = a.Id,
                FileUrl = a.FileUrl,
                FileType = a.FileType ?? "image"
            }).ToList();

            return new ResponseData<AttachmentResponse>(
                attachmentResponses,
                totalItems,
                request.PageNumber,
                request.PageSize
            );
        }

        public async Task<bool> DeleteUserAsync(int id)
        {
            var user = _context.Users.FirstOrDefault(u => u.Id == id);
            if (user == null)
                return false;

            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                // 1. Delete SkillUsers
                var skillUsers = _context.SkillUsers.Where(su => su.UserId == id);
                _context.SkillUsers.RemoveRange(skillUsers);

                // 2. Delete Applications for user
                var applications = _context.Applications.Where(a => a.UserId == id);
                _context.Applications.RemoveRange(applications);

                // 3. Delete Interactions (comments/likes) and their Attachments
                var interactions = _context.Interactions.Where(i => i.UserId == id).ToList();
                var interactionIds = interactions.Select(i => i.Id).ToList();
                var interactionAttachments = _context.Attachments.Where(a => a.InteractionId != null && interactionIds.Contains(a.InteractionId.Value));
                _context.Attachments.RemoveRange(interactionAttachments);
                _context.Interactions.RemoveRange(interactions);

                // 4. Delete Posts (with Attachments) and their Interactions
                var posts = _context.Posts.Where(p => p.UserId == id).ToList();
                var postIds = posts.Select(p => p.Id).ToList();
                var postInteractions = _context.Interactions.Where(i => postIds.Contains(i.PostId));
                _context.Interactions.RemoveRange(postInteractions);
                var postAttachments = _context.Attachments.Where(a => a.PostId != null && postIds.Contains(a.PostId.Value));
                _context.Attachments.RemoveRange(postAttachments);
                _context.Posts.RemoveRange(posts);

                // 5. Delete Blogs
                var blogs = _context.Blogs.Where(b => b.UserId == id);
                _context.Blogs.RemoveRange(blogs);

                // 6. Delete Follows
                var follows = _context.Follows.Where(f => f.UserId == id);
                _context.Follows.RemoveRange(follows);

                // 7. Delete Reviews
                var reviews = _context.Reviews.Where(r => r.UserId == id);
                _context.Reviews.RemoveRange(reviews);

                // 8. Delete CompanyMembers
                var companyMembers = _context.CompanyMembers.Where(cm => cm.UserId == id);
                _context.CompanyMembers.RemoveRange(companyMembers);

                // 9. DELETE COMPANIES CREATED BY USER (with full cascade)
                var createdCompanyIds = _context.Companies.Where(c => c.CreatedByUserId == id).Select(c => c.Id).ToList();
                foreach (var companyId in createdCompanyIds)
                {
                    // Delete Applications for all jobs of this company
                    var companyJobIds = _context.Jobs.Where(j => j.CompanyId == companyId).Select(j => j.Id).ToList();
                    var companyJobApplications = _context.Applications.Where(a => companyJobIds.Contains(a.JobId));
                    _context.Applications.RemoveRange(companyJobApplications);

                    // Delete SkillJobs for all jobs of this company
                    var companySkillJobs = _context.SkillJobs.Where(sj => companyJobIds.Contains(sj.JobId));
                    _context.SkillJobs.RemoveRange(companySkillJobs);

                    // Delete Jobs
                    var companyJobs = _context.Jobs.Where(j => j.CompanyId == companyId);
                    _context.Jobs.RemoveRange(companyJobs);

                    // Delete Posts (with Attachments and Interactions)
                    var companyPostIds = _context.Posts.Where(p => p.CompanyId == companyId).Select(p => p.Id).ToList();
                    var companyPostInteractions = _context.Interactions.Where(i => companyPostIds.Contains(i.PostId));
                    _context.Interactions.RemoveRange(companyPostInteractions);
                    var companyPostAttachments = _context.Attachments.Where(a => a.PostId != null && companyPostIds.Contains(a.PostId.Value));
                    _context.Attachments.RemoveRange(companyPostAttachments);
                    var companyPosts = _context.Posts.Where(p => p.CompanyId == companyId);
                    _context.Posts.RemoveRange(companyPosts);

                    // Delete Follows for this company
                    var companyFollows = _context.Follows.Where(f => f.CompanyId == companyId);
                    _context.Follows.RemoveRange(companyFollows);

                    // Delete Reviews for this company
                    var companyReviews = _context.Reviews.Where(r => r.CompanyId == companyId);
                    _context.Reviews.RemoveRange(companyReviews);

                    // Delete CompanyMembers for this company
                    var companyMembersToDelete = _context.CompanyMembers.Where(cm => cm.CompanyId == companyId);
                    _context.CompanyMembers.RemoveRange(companyMembersToDelete);
                }
                // Delete the companies themselves
                var createdCompanies = _context.Companies.Where(c => c.CreatedByUserId == id);
                _context.Companies.RemoveRange(createdCompanies);

                // 10. Delete User
                _context.Users.Remove(user);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();
                return true;
            }
            catch
            {
                await transaction.RollbackAsync();
                return false;
            }
        }
    }
}

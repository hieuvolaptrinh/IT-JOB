using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IUserService
    {
        ResponseData<UserResponse> GetAllUsers(PaginationRequest request);
        UserResponse? GetUserById(int id);
        UserResponse? UpdateUser(int id, UserUpdateRequest request);
        Task<UserResponse?> UpdateAvatar(int id, IFormFile file);
        Task<UserResponse?> UpdateCoverImage(int id, IFormFile file);
        Task<UserResponse?> UpdateCV(int id, IFormFile file);
        bool ChangePassword(int id, string currentPassword, string newPassword);
        ResponseData<Application> GetUserApplications(int userId, PaginationRequest request);
        IEnumerable<Skill> GetUserSkills(int userId);
        bool AddUserSkill(int userId, int skillId);
        bool RemoveUserSkill(int userId, int skillId);
        
        // Social features
        ResponseData<PostResponse> GetUserPosts(int userId, PaginationRequest request);
        ResponseData<AttachmentResponse> GetUserMedia(int userId, PaginationRequest request);
        
        // Admin features
        Task<bool> DeleteUserAsync(int id);
    }
}

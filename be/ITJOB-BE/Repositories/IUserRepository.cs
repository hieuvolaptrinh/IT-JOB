using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IUserRepository
    {
        IEnumerable<User> GetAll(int pageNumber, int pageSize, out int totalItems);
        User? GetById(int id);
        void Update(User user);
        bool SaveChanges();
        IEnumerable<Application> GetUserApplications(int userId, int pageNumber, int pageSize, out int totalItems);
        IEnumerable<Skill> GetUserSkills(int userId);
        bool AddUserSkill(int userId, int skillId);
        bool RemoveUserSkill(int userId, int skillId);
        
        // New methods for social features
        IEnumerable<Post> GetUserPosts(int userId, int pageNumber, int pageSize, out int totalItems);
        IEnumerable<Attachment> GetUserMedia(int userId, int pageNumber, int pageSize, out int totalItems);
    }
}

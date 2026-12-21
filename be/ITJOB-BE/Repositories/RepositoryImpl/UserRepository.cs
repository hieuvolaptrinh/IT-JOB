using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class UserRepository : IUserRepository
    {
        private readonly ITJobDbContext _context;

        public UserRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IEnumerable<User> GetAll(int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Users.AsQueryable();
            totalItems = query.Count();

            return query
                .OrderByDescending(u => u.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public User? GetById(int id)
        {
            return _context.Users
                .Include(u => u.SkillUsers)
                    .ThenInclude(su => su.Skill)
                .FirstOrDefault(u => u.Id == id);
        }

        public void Update(User user)
        {
            user.UpdatedAt = DateTime.Now;
            _context.Users.Update(user);
        }

        public bool SaveChanges()
        {
            return _context.SaveChanges() > 0;
        }

        public IEnumerable<Application> GetUserApplications(int userId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Applications
                .Include(a => a.Job)
                    .ThenInclude(j => j.Company)
                .Where(a => a.UserId == userId);

            totalItems = query.Count();

            return query
                .OrderByDescending(a => a.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public IEnumerable<Skill> GetUserSkills(int userId)
        {
            return _context.SkillUsers
                .Include(su => su.Skill)
                .Where(su => su.UserId == userId)
                .Select(su => su.Skill)
                .ToList();
        }

        public bool AddUserSkill(int userId, int skillId)
        {
            // Check if already exists
            var exists = _context.SkillUsers
                .Any(su => su.UserId == userId && su.SkillId == skillId);

            if (exists)
                return false;

            var skillUser = new SkillUser
            {
                UserId = userId,
                SkillId = skillId,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            _context.SkillUsers.Add(skillUser);
            return _context.SaveChanges() > 0;
        }

        public bool RemoveUserSkill(int userId, int skillId)
        {
            var skillUser = _context.SkillUsers
                .FirstOrDefault(su => su.UserId == userId && su.SkillId == skillId);

            if (skillUser == null)
                return false;

            _context.SkillUsers.Remove(skillUser);
            return _context.SaveChanges() > 0;
        }

        public IEnumerable<Post> GetUserPosts(int userId, int pageNumber, int pageSize, out int totalItems)
        {
            var query = _context.Posts
                .Include(p => p.User)
                .Include(p => p.Company)
                .Include(p => p.Attachments)
                .Include(p => p.Interactions)
                    .ThenInclude(i => i.User)
                .Where(p => p.UserId == userId);

            totalItems = query.Count();

            return query
                .OrderByDescending(p => p.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }

        public IEnumerable<Attachment> GetUserMedia(int userId, int pageNumber, int pageSize, out int totalItems)
        {
            // Get all attachments from user's posts
            var query = _context.Attachments
                .Include(a => a.Post)
                .Where(a => a.Post != null && a.Post.UserId == userId);

            totalItems = query.Count();

            return query
                .OrderByDescending(a => a.Post!.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();
        }
    }
}

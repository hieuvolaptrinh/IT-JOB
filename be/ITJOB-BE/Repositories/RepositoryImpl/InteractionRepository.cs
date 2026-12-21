using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class InteractionRepository : IInteractionRepository
    {
        private readonly ITJobDbContext _context;

        public InteractionRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public IEnumerable<Interaction> GetByPostId(int postId, int pageNumber, int pageSize, out int totalComments)
        {
            var query = _context.Interactions
                .Include(i => i.User)
                .Include(i => i.Attachments)
                .Where(i => i.PostId == postId && !string.IsNullOrEmpty(i.Content)); // Only comments

            totalComments = query.Count();

            return query
                .OrderByDescending(i => i.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .AsNoTracking()
                .ToList();
        }

        public Interaction? GetLikeByPostAndUser(int postId, int userId)
        {
            return _context.Interactions
                .FirstOrDefault(i => i.PostId == postId && i.UserId == userId && i.IsLiked == true && string.IsNullOrEmpty(i.Content));
        }

        public Interaction? GetById(int id)
        {
            return _context.Interactions
                .Include(i => i.User)
                .Include(i => i.Attachments)
                .FirstOrDefault(i => i.Id == id);
        }

        public int GetTotalLikes(int postId)
        {
            return _context.Interactions.Count(i => i.PostId == postId && i.IsLiked == true);
        }

        public int GetTotalComments(int postId)
        {
            return _context.Interactions.Count(i => i.PostId == postId && !string.IsNullOrEmpty(i.Content));
        }

        public void Add(Interaction interaction)
        {
            _context.Interactions.Add(interaction);
        }

        public void Update(Interaction interaction)
        {
            interaction.UpdatedAt = DateTime.Now;
            _context.Interactions.Update(interaction);
        }

        public void Delete(Interaction interaction)
        {
            _context.Interactions.Remove(interaction);
        }

        public void SaveChanges()
        {
            _context.SaveChanges();
        }
    }
}

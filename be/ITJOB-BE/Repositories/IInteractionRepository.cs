using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IInteractionRepository
    {
        IEnumerable<Interaction> GetByPostId(int postId, int pageNumber, int pageSize, out int totalComments);
        Interaction? GetLikeByPostAndUser(int postId, int userId);
        Interaction? GetById(int id);
        int GetTotalLikes(int postId);
        int GetTotalComments(int postId);
        void Add(Interaction interaction);
        void Update(Interaction interaction);
        void Delete(Interaction interaction);
        void SaveChanges();
    }
}

using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IInteractionService
    {
        ResponseData<InteractionResponse.CommentResponse> GetByPostId(int postId, int pageNumber = 1, int pageSize = 10);
        LikeResponse ToggleLike(int postId, int userId);
        Task<InteractionResponse.CommentResponse?> AddComment(CommentRequest request, List<IFormFile>? attachments = null);
        bool DeleteComment(int commentId, int userId);
        bool IsLikedByUser(int postId, int userId);
    }
}

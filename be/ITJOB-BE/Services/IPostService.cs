using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Services
{
    public interface IPostService
    {
        ResponseData<PostResponse> GetAllPosts(PaginationRequest request, int? currentUserId = null);
        PostResponse? GetPostById(int id, int? currentUserId = null);
        ResponseData<PostResponse> GetPostsByUserId(int userId, PaginationRequest request, int? currentUserId = null);
        ResponseData<PostResponse> GetPostsByCompanyId(int companyId, PaginationRequest request, int? currentUserId = null);
        Task<PostResponse?> CreatePost(PostCreateRequest request);
        PostResponse? UpdatePost(int id, PostRequest request);
        Task<PostResponse?> UpdatePostWithAttachments(int id, PostUpdateRequest request);
        bool DeletePost(int id);
    }
}

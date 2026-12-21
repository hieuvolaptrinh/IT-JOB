using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IBlogService
    {
        ResponseData<BlogResponse> GetAllBlogs(PaginationRequest request, int? categoryId = null);
        BlogResponse? GetBlogById(int id);
        ResponseData<BlogResponse> GetBlogsByUserId(int userId, PaginationRequest request);
        Task<BlogResponse?> CreateBlog(BlogCreateRequest request);
        Task<BlogResponse?> UpdateBlog(int id, BlogUpdateRequest request);
        bool DeleteBlog(int id);
    }
}

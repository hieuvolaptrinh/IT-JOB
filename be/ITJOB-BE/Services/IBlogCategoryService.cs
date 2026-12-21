using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IBlogCategoryService
    {
        List<BlogCategoryResponse> GetAllCategories();
        BlogCategoryResponse? GetCategoryById(int id);
    }
}

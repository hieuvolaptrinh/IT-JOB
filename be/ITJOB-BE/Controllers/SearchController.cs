using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SearchController : ControllerBase
    {
        private readonly ISearchService _searchService;

        public SearchController(ISearchService searchService)
        {
            _searchService = searchService;
        }

        /// <summary>
        /// Tìm kiếm tổng hợp theo Kỹ năng, Vị trí công việc, và Công ty
        /// </summary>
        /// <param name="request">Keyword tìm kiếm và thông tin phân trang</param>
        /// <returns>Danh sách Jobs, Companies, và Skills phù hợp</returns>
        [HttpGet]
        public async Task<IActionResult> Search([FromQuery] SearchRequest request)
        {
            try
            {
                var result = await _searchService.SearchAsync(request);
                return Ok(new
                {
                    success = true,
                    message = "Tìm kiếm thành công",
                    data = result
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Có lỗi xảy ra khi tìm kiếm",
                    error = ex.Message
                });
            }
        }
    }
}

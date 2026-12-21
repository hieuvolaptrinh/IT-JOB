using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BlogController : ControllerBase
    {
        private readonly IBlogService _blogService;

        public BlogController(IBlogService blogService)
        {
            _blogService = blogService;
        }

        [HttpGet]
        public IActionResult GetAll([FromQuery] PaginationRequest request, [FromQuery] int? categoryId = null)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _blogService.GetAllBlogs(request, categoryId);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var blog = _blogService.GetBlogById(id);
            if (blog == null)
                return NotFound(new { message = "Blog not found" });

            return Ok(blog);
        }

        [HttpGet("user/{userId}")]
        public IActionResult GetByUserId(int userId, [FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _blogService.GetBlogsByUserId(userId, request);
            return Ok(result);
        }

        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Create([FromForm] BlogCreateRequest request)
        {
            var blogResponse = await _blogService.CreateBlog(request);

            if (blogResponse == null)
                return BadRequest(new { message = "Failed to create blog" });

            return Ok(blogResponse);
        }

        [HttpPut("{id}")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Update(int id, [FromForm] BlogUpdateRequest request)
        {
            var blogResponse = await _blogService.UpdateBlog(id, request);

            if (blogResponse == null)
                return NotFound(new { message = "Blog not found" });

            return Ok(blogResponse);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var result = _blogService.DeleteBlog(id);
            if (!result)
                return NotFound(new { message = "Blog not found" });

            return NoContent();
        }
    }
}

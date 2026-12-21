using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using ITJOB_BE.Services.ServiceImpl;
using ITJOB_BE.Attributes;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PostController : ControllerBase
    {
        private readonly IPostService _postService;
        private readonly IInteractionService _interactionService;

        public PostController(IPostService postService, IInteractionService interactionService)
        {
            _postService = postService;
            _interactionService = interactionService;
        }

        // GET /api/post
        [HttpGet]
        public IActionResult GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] int? currentUserId = null)
        {
            if (pageNumber <= 0) pageNumber = 1;
            if (pageSize <= 0 || pageSize > 100) pageSize = 10;

            var request = new PaginationRequest 
            { 
                PageNumber = pageNumber, 
                PageSize = pageSize 
            };

            var result = _postService.GetAllPosts(request, currentUserId);
            return Ok(result);
        }

        // GET /api/post/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id, [FromQuery] int? currentUserId = null)
        {
            var post = _postService.GetPostById(id, currentUserId);
            if (post == null)
                return NotFound(new { message = "Post not found" });

            return Ok(post);
        }

        // GET /api/post/user/{userId}
        [HttpGet("user/{userId}")]
        public IActionResult GetByUserId(int userId, [FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] int? currentUserId = null)
        {
            if (pageNumber <= 0) pageNumber = 1;
            if (pageSize <= 0 || pageSize > 100) pageSize = 10;

            var request = new PaginationRequest 
            { 
                PageNumber = pageNumber, 
                PageSize = pageSize 
            };

            var result = _postService.GetPostsByUserId(userId, request, currentUserId);
            return Ok(result);
        }

        // GET /api/post/company/{companyId}
        [HttpGet("company/{companyId}")]
        public IActionResult GetByCompanyId(int companyId, [FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10, [FromQuery] int? currentUserId = null)
        {
            if (pageNumber <= 0) pageNumber = 1;
            if (pageSize <= 0 || pageSize > 100) pageSize = 10;

            var request = new PaginationRequest 
            { 
                PageNumber = pageNumber, 
                PageSize = pageSize 
            };

            var result = _postService.GetPostsByCompanyId(companyId, request, currentUserId);
            return Ok(result);
        }

        // POST /api/post - Create post with attachments
        [HttpPost]
        public async Task<IActionResult> Create([FromForm] PostCreateRequest request)
        {
            var postResponse = await _postService.CreatePost(request);

            if (postResponse == null)
                return BadRequest(new { message = "Only one of UserId or CompanyId must be provided." });

            return Ok(postResponse);
        }

        // PUT /api/post/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromForm] PostUpdateRequest request)
        {
            var postResponse = await _postService.UpdatePostWithAttachments(id, request);

            if (postResponse == null)
                return BadRequest(new { message = "Post not found or update failed" });

            return Ok(postResponse);
        }

        // DELETE /api/post/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var result = _postService.DeletePost(id);
            if (!result)
                return NotFound(new { message = "Post not found" });

            return NoContent();
        }

        // GET /api/post/{id}/comments - Get comments with pagination
        [HttpGet("{id}/comments")]
        public IActionResult GetComments(int id, [FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            if (pageNumber <= 0) pageNumber = 1;
            if (pageSize <= 0 || pageSize > 50) pageSize = 10;

            var result = _interactionService.GetByPostId(id, pageNumber, pageSize);
            return Ok(result);
        }

        // POST /api/post/{id}/like - Toggle like
        [HttpPost("{id}/like")]
        public IActionResult ToggleLike(int id, [FromBody] LikeRequest request)
        {
            if (request.UserId <= 0)
                return BadRequest(new { message = "UserId is required" });

            var result = _interactionService.ToggleLike(id, request.UserId);
            return Ok(result);
        }

        // POST /api/post/{id}/comment - Add comment
        [HttpPost("{id}/comment")]
        public async Task<IActionResult> AddComment(int id, [FromForm] CommentRequest request, [FromForm] List<IFormFile>? attachments)
        {
            if (string.IsNullOrEmpty(request.Content))
                return BadRequest(new { message = "Comment content is required" });

            request.PostId = id;
            var result = await _interactionService.AddComment(request, attachments);

            if (result == null)
                return BadRequest(new { message = "Failed to add comment" });

            return Ok(result);
        }

        // DELETE /api/post/{postId}/comment/{commentId}
        [HttpDelete("{postId}/comment/{commentId}")]
        public IActionResult DeleteComment(int postId, int commentId, [FromQuery] int userId)
        {
            if (userId <= 0)
                return BadRequest(new { message = "UserId is required" });

            var result = _interactionService.DeleteComment(commentId, userId);
            if (!result)
                return NotFound(new { message = "Comment not found or you don't have permission to delete" });

            return NoContent();
        }

        // GET /api/post/{id}/interactions (legacy - keep for compatibility)
        [HttpGet("{id}/interactions")]
        public IActionResult GetInteractionsByPostId(int id, [FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            if (pageNumber <= 0) pageNumber = 1;
            if (pageSize <= 0 || pageSize > 50) pageSize = 10;

            var result = _interactionService.GetByPostId(id, pageNumber, pageSize);
            return Ok(result);
        }
    }
}

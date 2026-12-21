using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using ITJOB_BE.Attributes;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace ITJOB_BE.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewController : ControllerBase
    {
        private readonly IReviewService _reviewService;

        public ReviewController(IReviewService reviewService)
        {
            _reviewService = reviewService;
        }

        // GET: api/Review/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            try
            {
                var review = _reviewService.GetById(id);
                if (review == null)
                {
                    return NotFound(new { success = false, message = "Review không tồn tại" });
                }
                return Ok(new { success = true, data = review });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        // GET: api/Review/company/{companyId}
        [HttpGet("company/{companyId}")]
        public IActionResult GetByCompanyId(int companyId, [FromQuery] PaginationRequest request)
        {
            try
            {
                var reviews = _reviewService.GetByCompanyId(companyId, request);
                return Ok(new { success = true, data = reviews });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        // GET: api/Review/user/{userId}
        [HttpGet("user/{userId}")]
        public IActionResult GetByUserId(int userId, [FromQuery] PaginationRequest request)
        {
            try
            {
                var reviews = _reviewService.GetByUserId(userId, request);
                return Ok(new { success = true, data = reviews });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        // POST: api/Review
        [HttpPost]
        [RequireRole("user")]
        public IActionResult Create([FromBody] CreateReviewRequest request)
        {
            try
            {
                var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (string.IsNullOrEmpty(userIdClaim))
                {
                    return Unauthorized(new { success = false, message = "Vui lòng đăng nhập" });
                }

                var userId = int.Parse(userIdClaim);
                var review = _reviewService.Create(userId, request);
                return Ok(new { success = true, message = "Tạo review thành công", data = review });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        // POST: api/Review/test (Endpoint test không cần login)
        [HttpPost("test")]
        public IActionResult CreateTest([FromBody] CreateReviewRequest request, [FromQuery] int userId = 11)
        {
            try
            {
                var review = _reviewService.Create(userId, request);
                return Ok(new { success = true, message = "Tạo review thành công", data = review });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        // PUT: api/Review/{id}
        [HttpPut("{id}")]
        [RequireRole("user")]
        public IActionResult Update(int id, [FromBody] UpdateReviewRequest request)
        {
            try
            {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
                if (userId == 0)
                {
                    return Unauthorized(new { success = false, message = "Vui lòng đăng nhập" });
                }

                var review = _reviewService.Update(id, userId, request);
                if (review == null)
                {
                    return NotFound(new { success = false, message = "Review không tồn tại" });
                }
                return Ok(new { success = true, message = "Cập nhật review thành công", data = review });
            }
            catch (UnauthorizedAccessException)
            {
                return StatusCode(403, new { success = false, message = "Bạn không có quyền chỉnh sửa review này" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        // DELETE: api/Review/{id}
        [HttpDelete("{id}")]
        [RequireRole("user", "admin")]
        public IActionResult Delete(int id)
        {
            try
            {
                var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
                if (userId == 0)
                {
                    return Unauthorized(new { success = false, message = "Vui lòng đăng nhập" });
                }

                var result = _reviewService.Delete(id, userId);
                if (!result)
                {
                    return NotFound(new { success = false, message = "Review không tồn tại" });
                }
                return Ok(new { success = true, message = "Xóa review thành công" });
            }
            catch (UnauthorizedAccessException)
            {
                return StatusCode(403, new { success = false, message = "Bạn không có quyền xóa review này" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }
    }
}

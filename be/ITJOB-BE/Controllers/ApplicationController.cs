using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using ITJOB_BE.Attributes;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationController : ControllerBase
    {
        private readonly IApplicationService _applicationService;

        public ApplicationController(IApplicationService applicationService)
        {
            _applicationService = applicationService;
        }

        [HttpGet]
        [RequireRole("admin")]
        public IActionResult GetAll([FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _applicationService.GetAll(request);
            return Ok(result);
        }

        [HttpPost]
        [RequireRole("user")]
        public async Task<IActionResult> Create([FromBody] ApplicationRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = await _applicationService.CreateAsync(request);
                return CreatedAtAction(nameof(GetAll), new { }, result);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Đã xảy ra lỗi khi ứng tuyển", error = ex.Message });
            }
        }

        [HttpGet("user/{userId}")]
        [RequireRole("user")]
        public IActionResult GetByUserId(int userId, [FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _applicationService.GetByUserId(userId, request);
            return Ok(result);
        }

        [HttpGet("company/{companyId}")]
        [RequireRole("employer")]
        public IActionResult GetByCompanyId(int companyId, [FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _applicationService.GetByCompanyId(companyId, request);
            return Ok(result);
        }

        [HttpPut("{jobId}/{userId}")]
        [RequireRole("employer")]
        public async Task<IActionResult> Update(int jobId, int userId, [FromBody] ApplicationUpdateRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = await _applicationService.UpdateAsync(jobId, userId, request);
                
                if (result == null)
                {
                    return NotFound(new { message = "Không tìm thấy đơn ứng tuyển" });
                }

                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Đã xảy ra lỗi khi cập nhật đơn ứng tuyển", error = ex.Message });
            }
        }

        [HttpDelete("{jobId}/{userId}")]
        [RequireRole("user", "employer")]
        public async Task<IActionResult> Delete(int jobId, int userId)
        {
            try
            {
                var result = await _applicationService.DeleteAsync(jobId, userId);
                
                if (!result)
                {
                    return NotFound(new { message = "Không tìm thấy đơn ứng tuyển" });
                }

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Đã xảy ra lỗi khi xóa đơn ứng tuyển", error = ex.Message });
            }
        }
    }
}

using ITJOB_BE.Models;
using ITJOB_BE.Services;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Attributes;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class JobController : ControllerBase
    {
        private readonly IJobService _jobService;

        public JobController(IJobService jobService)
        {
            _jobService = jobService;
        }

        [HttpGet]
        public IActionResult GetAll([FromQuery] PaginationRequest request)
        {
            var result = _jobService.GetAll(request);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var job = await _jobService.GetJobByIdAsync(id);
            return job == null ? NotFound() : Ok(job);
        }

        [HttpPost("{userId}")]
        [RequireRole("employer")]
        public async Task<IActionResult> Create(int userId, [FromBody] JobRequest request)
        {
            try
            {
                var created = await _jobService.CreateJobAsync(request, userId);
                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Forbid(ex.Message);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPut("{id}")]
        [RequireRole("employer")]
        public async Task<IActionResult> Update(int id, [FromBody] JobRequest request)
        {
            var updated = await _jobService.UpdateJobAsync(id, request);
            return updated == null ? NotFound() : Ok(updated);
        }

        [HttpDelete("{id}")]
        [RequireRole("employer", "admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _jobService.DeleteJobAsync(id);
            return deleted ? NoContent() : NotFound();
        }

        // GET /api/job/today
        [HttpGet("today")]
        public IActionResult GetJobsToday()
        {
            var result = _jobService.GetJobsToday();
            return Ok(result);
        }

        // GET /api/job/by-skill?skillId=1&pageNumber=1&pageSize=10
        [HttpGet("by-skill")]
        public IActionResult GetJobsBySkill([FromQuery] int skillId, [FromQuery] PaginationRequest request)
        {
            if (skillId <= 0)
                return BadRequest(new { message = "Invalid skillId" });

            var result = _jobService.GetJobsBySkill(skillId, request);
            return Ok(result);
        }

        // GET /api/job/by-company?companyId=1&pageNumber=1&pageSize=10
        [HttpGet("by-company")]
        public IActionResult GetJobsByCompanyId([FromQuery] int companyId, [FromQuery] PaginationRequest request)
        {
            if (companyId <= 0)
                return BadRequest(new { message = "Invalid companyId" });

            var result = _jobService.GetJobsByCompanyId(companyId, request);
            return Ok(result);
        }

        // GET /api/job/by-user/{userId}?pageNumber=1&pageSize=10
        [HttpGet("by-user/{userId}")]
        [RequireRole("employer")]
        public IActionResult GetJobsByUserId(int userId, [FromQuery] PaginationRequest request)
        {
            try
            {
                if (userId <= 0)
                    return BadRequest(new { message = "Invalid userId" });

                var result = _jobService.GetJobsByUserId(userId, request);
                return Ok(result);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Forbid(ex.Message);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
    }
}

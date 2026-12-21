using AutoMapper;
using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using ITJOB_BE.Attributes;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IMapper _mapper;

        public UserController(IUserService userService, IMapper mapper)
        {
            _userService = userService;
            _mapper = mapper;
        }

        // GET /api/user (Admin: get all users)
        [HttpGet]
        [RequireRole("admin")]
        public IActionResult GetAllUsers([FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _userService.GetAllUsers(request);
            return Ok(result);
        }

        // GET /api/user/{id}
        [HttpGet("{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _userService.GetUserById(id);
            if (user == null)
                return NotFound(new { message = "User not found" });

            return Ok(user);
        }

        // PUT /api/user/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateProfile(int id, [FromBody] UserUpdateRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = _userService.UpdateUser(id, request);
            if (user == null)
                return NotFound(new { message = "User not found" });

            return Ok(new { message = "Profile updated successfully", data = user });
        }

        // PUT /api/user/{id}/avatar
        [HttpPut("{id}/avatar")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UpdateAvatar(int id, IFormFile avatar)
        {
            if (avatar == null || avatar.Length == 0)
                return BadRequest(new { message = "Avatar file is required" });

            var user = await _userService.UpdateAvatar(id, avatar);
            if (user == null)
                return NotFound(new { message = "User not found" });

            return Ok(new { message = "Avatar updated successfully", data = user });
        }

        // PUT /api/user/{id}/cover-image
        [HttpPut("{id}/cover-image")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UpdateCoverImage(int id, IFormFile coverImage)
        {
            if (coverImage == null || coverImage.Length == 0)
                return BadRequest(new { message = "Cover image file is required" });

            var user = await _userService.UpdateCoverImage(id, coverImage);
            if (user == null)
                return NotFound(new { message = "User not found" });

            return Ok(new { message = "Cover image updated successfully", data = user });
        }

        // PUT /api/user/{id}/cv
        [HttpPut("{id}/cv")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UpdateCV(int id, IFormFile cv)
        {
            if (cv == null || cv.Length == 0)
                return BadRequest(new { message = "CV file is required" });

            var user = await _userService.UpdateCV(id, cv);
            if (user == null)
                return NotFound(new { message = "User not found" });

            return Ok(new { message = "CV updated successfully", data = user });
        }

        // POST /api/user/{id}/change-password
        [HttpPost("{id}/change-password")]
        public IActionResult ChangePassword(int id, [FromBody] ChangePasswordRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var success = _userService.ChangePassword(id, request.CurrentPassword, request.NewPassword);
            if (!success)
                return BadRequest(new { message = "Failed to change password" });

            return Ok(new { message = "Password changed successfully" });
        }

        // GET /api/user/{id}/applications
        [HttpGet("{id}/applications")]
        public IActionResult GetUserApplications(int id, [FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _userService.GetUserApplications(id, request);
            return Ok(result);
        }

        // GET /api/user/{id}/posts
        [HttpGet("{id}/posts")]
        public IActionResult GetUserPosts(int id, [FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 10;

            var result = _userService.GetUserPosts(id, request);
            return Ok(result);
        }

        // GET /api/user/{id}/media
        [HttpGet("{id}/media")]
        public IActionResult GetUserMedia(int id, [FromQuery] PaginationRequest request)
        {
            if (request.PageNumber <= 0) request.PageNumber = 1;
            if (request.PageSize <= 0) request.PageSize = 6; // Default 6 media items

            var result = _userService.GetUserMedia(id, request);
            return Ok(result);
        }

        // GET /api/user/{id}/skills
        [HttpGet("{id}/skills")]
        public IActionResult GetUserSkills(int id)
        {
            var skills = _userService.GetUserSkills(id);
            return Ok(new { data = skills });
        }

        // POST /api/user/{id}/skills
        [HttpPost("{id}/skills")]
        public IActionResult AddUserSkill(int id, [FromBody] AddSkillRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var success = _userService.AddUserSkill(id, request.SkillId);
            
            if (!success)
                return BadRequest(new { message = "Skill already exists or invalid" });

            return Ok(new { message = "Skill added to user", userId = id, skillId = request.SkillId });
        }

        // DELETE /api/user/{id}/skills/{skillId}
        [HttpDelete("{id}/skills/{skillId}")]
        public IActionResult RemoveUserSkill(int id, int skillId)
        {
            var success = _userService.RemoveUserSkill(id, skillId);
            if (!success)
                return NotFound(new { message = "Skill not found" });

            return NoContent();
        }

        // DELETE /api/user/{id} (Admin only - cascade delete)
        [HttpDelete("{id}")]
        [RequireRole("admin")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var deleted = await _userService.DeleteUserAsync(id);
            if (!deleted)
                return NotFound(new { message = "User not found or could not be deleted" });

            return NoContent();
        }
    }

    // Request DTOs for UserController
    public class ChangePasswordRequest
    {
        public string CurrentPassword { get; set; } = string.Empty;
        public string NewPassword { get; set; } = string.Empty;
    }

    public class AddSkillRequest
    {
        public int SkillId { get; set; }
    }
}

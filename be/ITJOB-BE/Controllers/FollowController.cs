
using ITJOB_BE.Models;
using ITJOB_BE.Services;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
	[ApiController]
	[Route("api/follows")]
	public class FollowController : ControllerBase
	{
		private readonly IFollowService _service;
		private readonly IMapper _mapper;

		public FollowController(IFollowService service, IMapper mapper)
		{
			_service = service;
			_mapper = mapper;
		}

		// POST: api/follows (toggle follow)
		[HttpPost]
		public IActionResult ToggleFollow([FromBody] FollowRequest request)
		{
			if (!ModelState.IsValid) return BadRequest(ModelState);
			var existing = _service.GetByUserAndCompany(request.UserId, request.CompanyId);
			if (existing == null)
			{
				var follow = _mapper.Map<Follow>(request);
				_service.Follow(follow);
				return Ok(new { followed = true });
			}
			else
			{
				_service.Unfollow(existing);
				return Ok(new { followed = false });
			}
		}

		// GET: api/follows/user/{userId}
		[HttpGet("user/{userId}")]
		public IActionResult GetFollowsByUser(int userId, [FromQuery] PaginationRequest request)
		{
			var result = _service.GetFollowsByUser(userId, request);
			return Ok(result);
		}

		// GET: api/follows/company/{companyId}
		[HttpGet("company/{companyId}")]
		public IActionResult GetFollowsByCompany(int companyId, [FromQuery] PaginationRequest request)
		{
			var result = _service.GetFollowsByCompany(companyId, request);
			return Ok(result);
		}
	}
}

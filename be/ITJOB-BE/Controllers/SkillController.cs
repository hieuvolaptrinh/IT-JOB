using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Models;
using ITJOB_BE.Services;
using ITJOB_BE.Mappers;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;

namespace ITJOB_BE.Controllers
{
	[ApiController]
	[Route("api/skills")]
	public class SkillController : ControllerBase
	{
			private readonly ISkillService _skillService;
			private readonly IMapper _mapper;

			public SkillController(ISkillService skillService, IMapper mapper)
			{
				_skillService = skillService;
				_mapper = mapper;
			}

		// GET: api/skills
		[HttpGet]
		public async Task<ActionResult> GetSkills([FromQuery] PaginationRequest request)
		{
			if (request.PageNumber <= 0) request.PageNumber = 1;
			if (request.PageSize <= 0) request.PageSize = 10;
			var result = await _skillService.GetAllAsync(request);
			return Ok(result);
		}

			// POST: api/skills
			[HttpPost]
			public async Task<ActionResult<Skill>> CreateSkill([FromBody] SkillRequest request)
			{
				if (!ModelState.IsValid) return BadRequest(ModelState);
				var skill = _mapper.Map<Skill>(request);
				var created = await _skillService.AddAsync(skill);
				return CreatedAtAction(nameof(GetSkills), new { id = created.Id }, created);
			}

			// PUT: api/skills/{id}
			[HttpPut("{id}")]
			public async Task<ActionResult<Skill>> UpdateSkill(int id, [FromBody] SkillRequest request)
			{
				if (!ModelState.IsValid) return BadRequest(ModelState);
				var skill = _mapper.Map<Skill>(request);
				var updated = await _skillService.UpdateAsync(id, skill);
				if (updated == null) return NotFound();
				return Ok(updated);
			}

		// DELETE: api/skills/{id}
		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteSkill(int id)
		{
			var deleted = await _skillService.DeleteAsync(id);
			if (!deleted) return NotFound();
			return NoContent();
		}
	}
}

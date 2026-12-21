using ITJOB_BE.Models;
using ITJOB_BE.Repositories;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ITJOB_BE.Services.ServiceImpl
{
	public class SkillService : ISkillService
	{
		private readonly ISkillRepository _skillRepository;

		public SkillService(ISkillRepository skillRepository)
		{
			_skillRepository = skillRepository;
		}

	public async Task<ResponseData<Skill>> GetAllAsync(PaginationRequest request)
	{
		if (request.PageNumber <= 0) request.PageNumber = 1;
		if (request.PageSize <= 0) request.PageSize = 10;

		int totalItems;
		var skills = _skillRepository.GetAllAsync(request.PageNumber, request.PageSize, out totalItems);
		// Add await to suppress async warning
		await Task.CompletedTask;
		return new ResponseData<Skill>(skills.ToList(), totalItems, request.PageNumber, request.PageSize);
	}	public async Task<Skill> GetByIdAsync(int id)
	{
	    return await _skillRepository.GetByIdAsync(id);
	}


	public async Task<Skill> AddAsync(Skill skill)
	{
	    return await _skillRepository.AddAsync(skill);
	}

	public async Task<Skill> UpdateAsync(int id, Skill skill)
	{
	    var existing = await _skillRepository.GetByIdAsync(id);
	    if (existing == null) return null;
	    existing.Name = skill.Name;
	    existing.UpdatedAt = System.DateTime.Now;
	    return await _skillRepository.UpdateAsync(existing);
	}

		public async Task<bool> DeleteAsync(int id)
		{
			return await _skillRepository.DeleteAsync(id);
		}
	}
}

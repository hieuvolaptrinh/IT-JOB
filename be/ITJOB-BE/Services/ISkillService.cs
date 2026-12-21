using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ITJOB_BE.Services
{
	public interface ISkillService
	{
		Task<ResponseData<Skill>> GetAllAsync(Dtos.Requests.PaginationRequest request);
		Task<Skill> GetByIdAsync(int id);
		Task<Skill> AddAsync(Skill skill);
		Task<Skill> UpdateAsync(int id, Skill skill);
		Task<bool> DeleteAsync(int id);
	}
}

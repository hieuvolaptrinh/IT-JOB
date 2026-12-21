using ITJOB_BE.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ITJOB_BE.Repositories
{
	public interface ISkillRepository
	{
		IEnumerable<Skill> GetAllAsync(int pageNumber, int pageSize, out int totalItems);
		Task<Skill> GetByIdAsync(int id);
		Task<Skill> AddAsync(Skill skill);
		Task<Skill> UpdateAsync(Skill skill);
		Task<bool> DeleteAsync(int id);
	}
}

using ITJOB_BE.Models;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using ITJOB_BE.Data;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
	public class SkillRepository : ISkillRepository
	{
		private readonly ITJobDbContext _context;

		public SkillRepository(ITJobDbContext context)
		{
			_context = context;
		}


		// Phân trang
		public IEnumerable<Skill> GetAllAsync(int pageNumber, int pageSize, out int totalItems)
		{
			var query = _context.Skills.AsQueryable();
			totalItems = query.Count();
			return query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToList();
		}


		public async Task<Skill> GetByIdAsync(int id)
		{
			return await _context.Skills.FindAsync(id);
		}

		public async Task<Skill> AddAsync(Skill skill)
		{
			_context.Skills.Add(skill);
			await _context.SaveChangesAsync();
			return skill;
		}

		public async Task<Skill> UpdateAsync(Skill skill)
		{
			_context.Skills.Update(skill);
			await _context.SaveChangesAsync();
			return skill;
		}

		public async Task<bool> DeleteAsync(int id)
		{
			var skill = await _context.Skills.FindAsync(id);
			if (skill == null) return false;
			_context.Skills.Remove(skill);
			await _context.SaveChangesAsync();
			return true;
		}
	}
}

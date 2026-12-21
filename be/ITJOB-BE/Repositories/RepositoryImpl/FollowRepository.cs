
using ITJOB_BE.Models;
using ITJOB_BE.Data;
using System.Collections.Generic;
using System.Linq;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
	public class FollowRepository : IFollowRepository
	{
		private readonly ITJobDbContext _context;

		public FollowRepository(ITJobDbContext context)
		{
			_context = context;
		}

		public void Add(Follow follow)
		{
			_context.Follows.Add(follow);
		}

		public void Delete(Follow follow)
		{
			_context.Follows.Remove(follow);
		}

		public Follow GetByUserAndCompany(int userId, int companyId)
		{
			return _context.Follows.FirstOrDefault(f => f.UserId == userId && f.CompanyId == companyId);
		}

		public IEnumerable<Follow> GetByUser(int userId, int pageNumber, int pageSize, out int totalItems)
		{
			var query = _context.Follows.Where(f => f.UserId == userId);
			totalItems = query.Count();
			return query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToList();
		}

		public IEnumerable<Follow> GetByCompany(int companyId, int pageNumber, int pageSize, out int totalItems)
		{
			var query = _context.Follows.Where(f => f.CompanyId == companyId);
			totalItems = query.Count();
			return query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToList();
		}

		public void SaveChanges()
		{
			_context.SaveChanges();
		}
	}
}

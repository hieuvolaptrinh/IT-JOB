
using ITJOB_BE.Models;
using System.Collections.Generic;

namespace ITJOB_BE.Repositories
{
	public interface IFollowRepository
	{
		void Add(Follow follow);
		void Delete(Follow follow);
		Follow GetByUserAndCompany(int userId, int companyId);
		IEnumerable<Follow> GetByUser(int userId, int pageNumber, int pageSize, out int totalItems);
		IEnumerable<Follow> GetByCompany(int companyId, int pageNumber, int pageSize, out int totalItems);
		void SaveChanges();
	}
}

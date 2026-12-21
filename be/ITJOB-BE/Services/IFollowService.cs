
using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using System.Collections.Generic;

namespace ITJOB_BE.Services
{
	public interface IFollowService
	{
		void Follow(Follow follow);
		void Unfollow(Follow follow);
		ResponseData<Follow> GetFollowsByUser(int userId, PaginationRequest request);
		ResponseData<Follow> GetFollowsByCompany(int companyId, PaginationRequest request);
		Follow GetByUserAndCompany(int userId, int companyId);
	}
}

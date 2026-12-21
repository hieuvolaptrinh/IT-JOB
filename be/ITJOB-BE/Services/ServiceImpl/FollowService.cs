
using ITJOB_BE.Models;
using ITJOB_BE.Repositories;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using System.Collections.Generic;

namespace ITJOB_BE.Services.ServiceImpl
{
	public class FollowService : IFollowService
	{
		private readonly IFollowRepository _repository;

		public FollowService(IFollowRepository repository)
		{
			_repository = repository;
		}

		public void Follow(Follow follow)
		{
			_repository.Add(follow);
			_repository.SaveChanges();
		}

		public void Unfollow(Follow follow)
		{
			_repository.Delete(follow);
			_repository.SaveChanges();
		}

		public ResponseData<Follow> GetFollowsByUser(int userId, PaginationRequest request)
		{
			if (request.PageNumber <= 0) request.PageNumber = 1;
			if (request.PageSize <= 0) request.PageSize = 10;
			int totalItems;
			var follows = _repository.GetByUser(userId, request.PageNumber, request.PageSize, out totalItems);
			return new ResponseData<Follow>(follows.ToList(), totalItems, request.PageNumber, request.PageSize);
		}

		public ResponseData<Follow> GetFollowsByCompany(int companyId, PaginationRequest request)
		{
			if (request.PageNumber <= 0) request.PageNumber = 1;
			if (request.PageSize <= 0) request.PageSize = 10;
			int totalItems;
			var follows = _repository.GetByCompany(companyId, request.PageNumber, request.PageSize, out totalItems);
			return new ResponseData<Follow>(follows.ToList(), totalItems, request.PageNumber, request.PageSize);
		}

		public Follow GetByUserAndCompany(int userId, int companyId)
		{
			return _repository.GetByUserAndCompany(userId, companyId);
		}
	}
}

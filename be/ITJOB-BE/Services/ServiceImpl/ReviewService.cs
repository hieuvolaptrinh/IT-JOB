using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Mappers;
using ITJOB_BE.Models;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class ReviewService : IReviewService
    {
        private readonly IReviewRepository _reviewRepository;

        public ReviewService(IReviewRepository reviewRepository)
        {
            _reviewRepository = reviewRepository;
        }

        public ReviewResponse? GetById(int id)
        {
            var review = _reviewRepository.GetById(id);
            return review?.ToReviewResponse();
        }

        public ResponseData<ReviewResponse> GetByCompanyId(int companyId, PaginationRequest request)
        {
            var reviews = _reviewRepository.GetByCompanyId(
                companyId,
                request.PageNumber,
                request.PageSize,
                out int totalItems
            );

            var reviewResponses = reviews.Select(r => r.ToReviewResponse()).ToList();

            return new ResponseData<ReviewResponse>(
                reviewResponses,
                totalItems,
                request.PageNumber,
                request.PageSize
            );
        }

        public ResponseData<ReviewResponse> GetByUserId(int userId, PaginationRequest request)
        {
            var reviews = _reviewRepository.GetByUserId(
                userId,
                request.PageNumber,
                request.PageSize,
                out int totalItems
            );

            var reviewResponses = reviews.Select(r => r.ToReviewResponse()).ToList();

            return new ResponseData<ReviewResponse>(
                reviewResponses,
                totalItems,
                request.PageNumber,
                request.PageSize
            );
        }

        public ReviewResponse Create(int userId, CreateReviewRequest request)
        {
            // Kiểm tra user đã review company này chưa
            if (_reviewRepository.UserHasReviewedCompany(userId, request.CompanyId))
            {
                throw new Exception("Bạn đã đánh giá công ty này rồi");
            }

            var review = new Review
            {
                UserId = userId,
                CompanyId = request.CompanyId,
                Rating = request.Rating,
                Comment = request.Comment,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            var createdReview = _reviewRepository.Create(review);
            return createdReview.ToReviewResponse();
        }

        public ReviewResponse? Update(int id, int userId, UpdateReviewRequest request)
        {
            var review = _reviewRepository.GetById(id);
            if (review == null)
                return null;

            // Chỉ cho phép user sở hữu review mới được update
            if (review.UserId != userId)
            {
                throw new UnauthorizedAccessException("Bạn không có quyền chỉnh sửa review này");
            }

            if (request.Rating.HasValue)
                review.Rating = request.Rating.Value;

            if (!string.IsNullOrEmpty(request.Comment))
                review.Comment = request.Comment;

            var updatedReview = _reviewRepository.Update(review);
            return updatedReview.ToReviewResponse();
        }

        public bool Delete(int id, int userId)
        {
            var review = _reviewRepository.GetById(id);
            if (review == null)
                return false;

            // Chỉ cho phép user sở hữu review mới được xóa
            if (review.UserId != userId)
            {
                throw new UnauthorizedAccessException("Bạn không có quyền xóa review này");
            }

            return _reviewRepository.Delete(id);
        }
    }
}

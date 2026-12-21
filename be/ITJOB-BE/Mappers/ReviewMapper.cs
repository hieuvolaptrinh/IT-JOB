using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Mappers
{
    public static class ReviewMapper
    {
        public static ReviewResponse ToReviewResponse(this Review review)
        {
            return new ReviewResponse
            {
                Id = review.Id,
                UserId = review.UserId,
                UserName = review.User?.FullName ?? "",
                UserAvatar = review.User?.Avatar ?? string.Empty,
                CompanyId = review.CompanyId,
                CompanyName = review.Company?.Name ?? "",
                Rating = review.Rating ?? 0,
                Comment = review.Comment ?? string.Empty,
                CreatedAt = review.CreatedAt ?? DateTime.Now,
                UpdatedAt = review.UpdatedAt ?? DateTime.Now
            };
        }
    }
}

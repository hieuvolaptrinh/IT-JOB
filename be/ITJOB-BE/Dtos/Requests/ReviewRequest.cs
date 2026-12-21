using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
    // Base class cho Review requests
    public class ReviewRequestBase
    {
        [Required]
        [Range(1, 5, ErrorMessage = "Rating phải từ 1 đến 5")]
        public int Rating { get; set; }

        [Required]
        public string Comment { get; set; } = string.Empty;
    }

    // Dùng cho tạo review mới
    public class CreateReviewRequest : ReviewRequestBase
    {
        [Required]
        public int CompanyId { get; set; }
    }

    // Dùng cho cập nhật review (các field optional)
    public class UpdateReviewRequest
    {
        [Range(1, 5, ErrorMessage = "Rating phải từ 1 đến 5")]
        public int? Rating { get; set; }

        public string? Comment { get; set; }
    }
}

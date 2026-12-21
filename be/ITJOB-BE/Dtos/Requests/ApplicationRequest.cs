using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
    public class ApplicationRequest
    {
        [Required(ErrorMessage = "JobId là bắt buộc")]
        public int JobId { get; set; }

        [Required(ErrorMessage = "UserId là bắt buộc")]
        public int UserId { get; set; }

        [Required(ErrorMessage = "CV URL là bắt buộc")]
        [Url(ErrorMessage = "CV URL không hợp lệ")]
        public string CvUrl { get; set; } = string.Empty;

        [MaxLength(2000, ErrorMessage = "Cover letter không được vượt quá 2000 ký tự")]
        public string? CoverLetter { get; set; }
    }
     public class ApplicationUpdateRequest
    {
        [Url(ErrorMessage = "CV URL không hợp lệ")]
        public string? CvUrl { get; set; }

        [MaxLength(2000, ErrorMessage = "Cover letter không được vượt quá 2000 ký tự")]
        public string? CoverLetter { get; set; }

        [MaxLength(50, ErrorMessage = "Status không được vượt quá 50 ký tự")]
        public string? Status { get; set; }
    }
}

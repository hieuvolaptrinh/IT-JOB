using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
    public class RegisterHRRequest
    {
        // User Info
        [Required(ErrorMessage = "Họ tên là bắt buộc")]
        public string FullName { get; set; } = null!;

        [Required(ErrorMessage = "Email là bắt buộc")]
        [EmailAddress(ErrorMessage = "Email không hợp lệ")]
        public string Email { get; set; } = null!;

        [Required(ErrorMessage = "Mật khẩu là bắt buộc")]
        [MinLength(6, ErrorMessage = "Mật khẩu phải có ít nhất 6 ký tự")]
        public string Password { get; set; } = null!;

        [Required(ErrorMessage = "Số điện thoại là bắt buộc")]
        public string Phone { get; set; } = null!;

        public string? Gender { get; set; }

        public string? DateOfBirth { get; set; }

        public string? Avatar { get; set; }

        public string? CoverImage { get; set; }

        // Company Info
        [Required(ErrorMessage = "Tên công ty là bắt buộc")]
        public string CompanyName { get; set; } = null!;

        public string? CompanyAvatar { get; set; }

        public string? CompanyCoverImage { get; set; }

        public string? CompanyNationality { get; set; }

        public string? CompanyWebsite { get; set; }

        public string? CompanyDescription { get; set; }

        public int? CompanyFoundedYear { get; set; }

        public string? CompanyAddress { get; set; }

        // Location - Required for company
        public int ProvinceId { get; set; }

        public int WardId { get; set; }
    }
}

using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
    public class CompanyRequest
    {
        [Required(ErrorMessage = "Tên công ty là bắt buộc")]
        [MaxLength(150)]
        public string Name { get; set; }

        public string? Avatar { get; set; }
        public string? CoverImage { get; set; }

        [MaxLength(100)]
        public string? Nationality { get; set; }

        [Url(ErrorMessage = "Website không hợp lệ")]
        public string? Website { get; set; }

        [MaxLength(1000)]
        public string? Description { get; set; }

        [Range(1800, 2100, ErrorMessage = "Năm thành lập không hợp lệ")]
        public int? FoundedYear { get; set; }
    }
}

using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
    public class CompanyUpdateRequest
    {
        [Required(ErrorMessage = "Tên công ty là bắt buộc")]
        [MaxLength(150)]
        public string Name { get; set; } = null!;

        [MaxLength(100)]
        public string? Nationality { get; set; }

        [Url(ErrorMessage = "Website không hợp lệ")]
        public string? Website { get; set; }

        [MaxLength(2000)]
        public string? Description { get; set; }

        [Range(1800, 2100, ErrorMessage = "Năm thành lập không hợp lệ")]
        public int? FoundedYear { get; set; }

        [MaxLength(500)]
        public string? Address { get; set; }

        public int? WardId { get; set; }
    }
}

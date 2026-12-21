namespace ITJOB_BE.Dtos.Responses
{
    public class ApplicationResponse
    {
        public int JobId { get; set; }
        public int UserId { get; set; }
        public string? CvUrl { get; set; }
        public string? CoverLetter { get; set; }
        public string? Status { get; set; }
        public DateTime? CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        
        // Thông tin bổ sung từ Job
        public string? JobTitle { get; set; }
        public string? CompanyName { get; set; }

        public string? CompanyLogo { get; set; }

        // Thông tin bổ sung từ User
        public string? UserFullName { get; set; }
        public string? UserEmail { get; set; }
    }
}

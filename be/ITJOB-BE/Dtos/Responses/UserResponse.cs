namespace ITJOB_BE.Dtos.Responses
{
    public class UserResponse
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public string? Gender { get; set; }
        public DateOnly? DateOfBirth { get; set; }
        public string? Avatar { get; set; }
        public string? CoverImage { get; set; }
        public string? Address { get; set; }

        public string? CvUrl { get; set; }
        public string Role { get; set; } = "user";
    }
}

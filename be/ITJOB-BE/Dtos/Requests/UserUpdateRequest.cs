namespace ITJOB_BE.Dtos.Requests
{
    public class UserUpdateRequest
    {
        public string? FullName { get; set; }
        public string? Phone { get; set; }
        public string? Gender { get; set; }
        public DateOnly? DateOfBirth { get; set; }
        public string? Address { get; set; }
    }

    public class UpdateAvatarRequest
    {
        public IFormFile Avatar { get; set; } = null!;
    }

    public class UpdateCoverImageRequest
    {
        public IFormFile CoverImage { get; set; } = null!;
    }
}

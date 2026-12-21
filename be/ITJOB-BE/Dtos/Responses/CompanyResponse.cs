namespace ITJOB_BE.Dtos.Responses
{
    public class CompanyResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Avatar { get; set; }
        public string? CoverImage { get; set; }
        public string? Nationality { get; set; }
        public string? Website { get; set; }
        public string? Description { get; set; }
        public int? FoundedYear { get; set; }
        public string? Address { get; set; }
        public int? WardId { get; set; }
        public string? WardName { get; set; }
        public string? ProvinceName { get; set; }
        public int? CreatedByUserId { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }
}

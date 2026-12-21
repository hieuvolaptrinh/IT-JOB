namespace ITJOB_BE.Dtos.Responses
{
    public class CompanyLogoResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Avatar { get; set; }
    }
}

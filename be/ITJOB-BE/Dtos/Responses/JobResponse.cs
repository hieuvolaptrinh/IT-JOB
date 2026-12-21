namespace ITJOB_BE.Dtos.Responses
{
    public class JobResponse
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? Type { get; set; }
        public string Status { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public DateOnly? Deadline { get; set; }
        public DateTime CreatedAt { get; set; }
        public JobCompanyResponse? Company { get; set; }
        public List<JobSkillResponse> Skills { get; set; } = new List<JobSkillResponse>();
    }

    public class JobCompanyResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Avatar { get; set; }
        public string? Website { get; set; }
        public string? Address { get; set; }
        public string? City { get; set; }
    }

    public class JobSkillResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
    }

    public class JobTodayResponse
    {
        public int Id { get; set; }
        public int CompanyId { get; set; }
        public string Company { get; set; } = string.Empty;

        public string CompanyDescription { get; set; } = string.Empty;
        public string Logo { get; set; } = string.Empty;

        public string CoverImage { get; set; } = string.Empty;
        public string Position { get; set; } = string.Empty;
        public List<string> Skills { get; set; } = new List<string>();
    }
}

using ITJOB_BE.Models;

namespace ITJOB_BE.Dtos.Responses
{
    public class SearchResponse
    {
        public string SearchType { get; set; } = "mixed"; // "job", "company", "skill", "mixed"
        public List<JobSearchResult> Jobs { get; set; } = new List<JobSearchResult>();
        public List<CompanySearchResult> Companies { get; set; } = new List<CompanySearchResult>();
        public int TotalResults { get; set; }
        public int PageNumber { get; set; }
        public int PageSize { get; set; }
        public string? Message { get; set; }
    }

    public class JobSearchResult
    {
        public int Id { get; set; }
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public string? Type { get; set; }
        public DateOnly? Deadline { get; set; }
        public string? Status { get; set; }
        public CompanyInfo Company { get; set; } = null!;
        public List<string> Skills { get; set; } = new List<string>();
    }

    public class CompanySearchResult
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Avatar { get; set; }
        public string? Description { get; set; }
        public string? Address { get; set; }
        public int JobCount { get; set; }
    }

    public class SkillSearchResult
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public int JobCount { get; set; }
    }

    public class CompanyInfo
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Avatar { get; set; }
    }
}

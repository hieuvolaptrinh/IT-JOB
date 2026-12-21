using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Job
{
    public int Id { get; set; }

    public int CompanyId { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public string? Type { get; set; }

    public int? Quantity { get; set; }

    public DateOnly? Deadline { get; set; }

    public string? Status { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<Application> Applications { get; set; } = new List<Application>();

    public virtual Company Company { get; set; } = null!;

    public virtual ICollection<SkillJob> SkillJobs { get; set; } = new List<SkillJob>();
}

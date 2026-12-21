using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Company
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public string? Avatar { get; set; }

    public string? CoverImage { get; set; }

    public string? Nationality { get; set; }

    public string? Website { get; set; }

    public string? Description { get; set; }

    public int? FoundedYear { get; set; }

    public string? Address { get; set; }

    public int? WardId { get; set; }

    public int? CreatedByUserId { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }

    public virtual ICollection<CompanyMember> CompanyMembers { get; set; } = new List<CompanyMember>();

    public virtual User? CreatedByUser { get; set; }

    public virtual ICollection<Follow> Follows { get; set; } = new List<Follow>();

    public virtual ICollection<Job> Jobs { get; set; } = new List<Job>();

    public virtual ICollection<Post> Posts { get; set; } = new List<Post>();

    public virtual ICollection<Review> Reviews { get; set; } = new List<Review>();

    public virtual Ward? Ward { get; set; }
}

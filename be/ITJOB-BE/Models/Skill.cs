using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Skill
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<SkillJob> SkillJobs { get; set; } = new List<SkillJob>();

    public virtual ICollection<SkillUser> SkillUsers { get; set; } = new List<SkillUser>();
}

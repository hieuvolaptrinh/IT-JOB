using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class SkillJob
{
    public int SkillId { get; set; }

    public int JobId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual Job Job { get; set; } = null!;

    public virtual Skill Skill { get; set; } = null!;
}

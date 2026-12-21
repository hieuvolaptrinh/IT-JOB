using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class SkillUser
{
    public int SkillId { get; set; }

    public int UserId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual Skill Skill { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

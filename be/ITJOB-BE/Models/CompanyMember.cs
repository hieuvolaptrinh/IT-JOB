using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class CompanyMember
{
    public int CompanyId { get; set; }

    public int UserId { get; set; }

    public string Status { get; set; } = null!;

    public DateTime? JoinedAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual Company Company { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

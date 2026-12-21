using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Follow
{
    public int UserId { get; set; }

    public int CompanyId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual Company Company { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

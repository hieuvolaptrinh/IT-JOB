using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Application
{
    public int JobId { get; set; }

    public int UserId { get; set; }

    public string? CvUrl { get; set; }

    public string? CoverLetter { get; set; }

    public string? Status { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual Job Job { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

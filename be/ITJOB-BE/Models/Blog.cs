using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Blog
{
    public int Id { get; set; }

    public int UserId { get; set; }

    public int CategoryId { get; set; }

    public string Title { get; set; } = null!;

    public string? Excerpt { get; set; }

    public string Content { get; set; } = null!;

    public string? ReadTime { get; set; }

    public string? Image { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual BlogCategory Category { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

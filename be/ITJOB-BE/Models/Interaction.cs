using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Interaction
{
    public int Id { get; set; }

    public int PostId { get; set; }

    public int UserId { get; set; }

    public bool? IsLiked { get; set; }

    public string? Content { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<Attachment> Attachments { get; set; } = new List<Attachment>();

    public virtual Post Post { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

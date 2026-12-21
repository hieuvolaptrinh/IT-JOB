using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Attachment
{
    public int Id { get; set; }

    public int? PostId { get; set; }

    public int? InteractionId { get; set; }

    public string? FileType { get; set; }

    public string FileUrl { get; set; } = null!;

    public virtual Interaction? Interaction { get; set; }

    public virtual Post? Post { get; set; }
}

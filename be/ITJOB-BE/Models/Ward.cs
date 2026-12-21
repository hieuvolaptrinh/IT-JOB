using System;
using System.Collections.Generic;

namespace ITJOB_BE.Models;

public partial class Ward
{
    public int Id { get; set; }

    public int ProvinceId { get; set; }

    public string Name { get; set; } = null!;

    public virtual ICollection<Company> Companies { get; set; } = new List<Company>();

    public virtual Province Province { get; set; } = null!;
}

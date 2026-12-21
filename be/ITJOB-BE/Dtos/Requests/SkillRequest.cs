
using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
	public class SkillRequest
	{
		[Required]
		[MaxLength(100)]
		public string Name { get; set; }
	}
}

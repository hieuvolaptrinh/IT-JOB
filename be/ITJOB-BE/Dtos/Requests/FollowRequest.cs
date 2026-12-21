
using System.ComponentModel.DataAnnotations;

namespace ITJOB_BE.Dtos.Requests
{
	public class FollowRequest
	{
		[Required]
		public int UserId { get; set; }

		[Required]
		public int CompanyId { get; set; }
	}
}

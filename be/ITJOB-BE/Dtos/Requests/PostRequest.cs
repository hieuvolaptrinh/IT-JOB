namespace ITJOB_BE.Dtos.Requests
{
    public class PostRequest
    {
        public string Content { get; set; }

        public int? UserId { get; set; }
        public int? CompanyId { get; set; }
    }
}

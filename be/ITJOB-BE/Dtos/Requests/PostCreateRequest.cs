namespace ITJOB_BE.Dtos.Requests
{
    public class PostCreateRequest
    {
        public string Content { get; set; } = string.Empty;
        public int? UserId { get; set; }
        public int? CompanyId { get; set; }
        public List<IFormFile>? Images { get; set; }
        public IFormFile? Video { get; set; }
    }
}

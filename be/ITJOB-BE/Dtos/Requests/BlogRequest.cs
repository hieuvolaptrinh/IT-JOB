namespace ITJOB_BE.Dtos.Requests
{
    public class BlogRequest
    {
        public int UserId { get; set; }
        public int CategoryId { get; set; }
        public string Title { get; set; }
        public string? Excerpt { get; set; }
        public string Content { get; set; }
        public string? ReadTime { get; set; }
        public string? Image { get; set; }
    }
}

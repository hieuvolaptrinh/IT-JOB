namespace ITJOB_BE.Dtos.Requests
{
    public class BlogCreateRequest
    {
        public int UserId { get; set; }
        public int CategoryId { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Excerpt { get; set; }
        public string Content { get; set; } = string.Empty;
        public string? ReadTime { get; set; }
        
        // Upload image file thay vì link
        public IFormFile? Image { get; set; }
    }
}

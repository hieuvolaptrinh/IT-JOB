namespace ITJOB_BE.Dtos.Requests
{
    public class BlogUpdateRequest
    {
        public int? CategoryId { get; set; }
        public string? Title { get; set; }
        public string? Excerpt { get; set; }
        public string? Content { get; set; }
        public string? ReadTime { get; set; }
        
        // Upload image mới (nếu có, sẽ xóa ảnh cũ)
        public IFormFile? Image { get; set; }
    }
}

namespace ITJOB_BE.Dtos.Requests
{
    public class PostUpdateRequest
    {
        public string? Content { get; set; }
        
        // Nếu có ảnh mới, sẽ xóa tất cả ảnh cũ và thay bằng ảnh mới
        public List<IFormFile>? Images { get; set; }
        
        // Video mới (nếu có)
        public IFormFile? Video { get; set; }
    }
}

namespace ITJOB_BE.Dtos.Requests
{
    public class InteractionRequest
    {
        public int PostId { get; set; }
        public int UserId { get; set; }
        public bool IsLike { get; set; } // true = like, false = comment
        public string? Content { get; set; } // Nội dung comment (chỉ dùng khi IsLike = false)
    }

    public class LikeRequest
    {
        public int PostId { get; set; }
        public int UserId { get; set; }
    }

    public class CommentRequest
    {
        public int PostId { get; set; }
        public int UserId { get; set; }
        public string Content { get; set; } = string.Empty;
    }
}

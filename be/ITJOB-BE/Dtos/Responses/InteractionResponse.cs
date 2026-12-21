namespace ITJOB_BE.Dtos.Responses
{
    public class InteractionResponse
    {
        public int TotalLikes { get; set; }
        public int TotalComments { get; set; }
        public bool IsLikedByCurrentUser { get; set; }
        public List<CommentResponse> Comments { get; set; } = new List<CommentResponse>();

        public class CommentResponse
        {
            public int Id { get; set; }
            public PostResponse.UserResponse User { get; set; } = null!;
            public string Content { get; set; } = string.Empty;
            public bool IsLiked { get; set; }
            public DateTime CreatedAt { get; set; }
            public List<AttachmentResponse> Attachments { get; set; } = new List<AttachmentResponse>();
        }
    }

    public class LikeResponse
    {
        public int PostId { get; set; }
        public int UserId { get; set; }
        public bool IsLiked { get; set; }
        public int TotalLikes { get; set; }
    }
}

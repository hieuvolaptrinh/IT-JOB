namespace ITJOB_BE.Dtos.Responses
{
    public class PostResponse
    {
        public int Id { get; set; }
        public string Content { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public PostResponse.UserResponse? User { get; set; }
        public PostResponse.CompanyResponse? Company { get; set; }
        public InteractionResponse? Interaction { get; set; }
        public List<AttachmentResponse> Attachments { get; set; } = new List<AttachmentResponse>();

        public class UserResponse
        {
            public int Id { get; set; }
            public string FullName { get; set; } = string.Empty;
            public string Avatar { get; set; } = string.Empty;
        }

        public class CompanyResponse
        {
            public int Id { get; set; }
            public string Name { get; set; } = string.Empty;
            public string Avatar { get; set; } = string.Empty;
            public string Address { get; set; } = string.Empty;
        }
    }
}

namespace ITJOB_BE.Dtos.Responses
{
    public class BlogResponse
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string? Excerpt { get; set; }
        public string Content { get; set; }
        public string? ReadTime { get; set; }
        public string? Image { get; set; }
        public string Author { get; set; }
        public string Category { get; set; }
        public DateTime Date { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }

        public class AuthorInfo
        {
            public int Id { get; set; }
            public string FullName { get; set; }
            public string Avatar { get; set; }
        }

        public class CategoryInfo
        {
            public int Id { get; set; }
            public string Name { get; set; }
        }
    }
}

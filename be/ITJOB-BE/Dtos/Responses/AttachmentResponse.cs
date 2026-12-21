namespace ITJOB_BE.Dtos.Responses
{
    public class AttachmentResponse
    {
        public int Id { get; set; }
        public string FileUrl { get; set; } = string.Empty;
        public string FileType { get; set; } = string.Empty; // "image" or "video"
    }
}

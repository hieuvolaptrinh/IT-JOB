namespace ITJOB_BE.Dtos.Requests
{
    public class JobRequest
    {
        public string Title { get; set; }
        public string? Description { get; set; }
        public string? Type { get; set; }
        public int Quantity { get; set; } = 1;
        public DateOnly? Deadline { get; set; }
        public string? Status { get; set; }  // Khi create có thể bỏ hoặc auto = "open"
    }
}

namespace ITJOB_BE.Dtos.Responses
{
    public class ResponseData<T>
    {
        public int Page { get; set; }
        public int PageSize { get; set; }
        public int TotalItems { get; set; }
        public int TotalPages { get; set; }
        public List<T> Data { get; set; }

        public ResponseData(List<T> data, int totalItems, int page, int pageSize)
        {
            Data = data;
            TotalItems = totalItems;
            Page = page;
            PageSize = pageSize;
            TotalPages = (int)Math.Ceiling(totalItems / (double)pageSize);
        }
    }
}

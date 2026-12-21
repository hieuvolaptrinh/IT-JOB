using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface ISearchService
    {
        Task<SearchResponse> SearchAsync(SearchRequest request);
    }
}

using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Repositories
{
    public interface ISearchRepository
    {
        Task<SearchResponse> SearchAsync(SearchRequest request);
    }
}

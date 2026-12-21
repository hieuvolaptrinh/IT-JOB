using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class SearchService : ISearchService
    {
        private readonly ISearchRepository _searchRepository;

        public SearchService(ISearchRepository searchRepository)
        {
            _searchRepository = searchRepository;
        }

        public async Task<SearchResponse> SearchAsync(SearchRequest request)
        {
            // Validate request
            if (request.PageNumber < 1)
                request.PageNumber = 1;
            
            if (request.PageSize < 1 || request.PageSize > 100)
                request.PageSize = 10;

            return await _searchRepository.SearchAsync(request);
        }
    }
}

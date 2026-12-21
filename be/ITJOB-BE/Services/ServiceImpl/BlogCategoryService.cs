using AutoMapper;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class BlogCategoryService : IBlogCategoryService
    {
        private readonly IBlogCategoryRepository _repository;
        private readonly IMapper _mapper;

        public BlogCategoryService(IBlogCategoryRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public List<BlogCategoryResponse> GetAllCategories()
        {
            var categories = _repository.GetAll();
            return _mapper.Map<List<BlogCategoryResponse>>(categories);
        }

        public BlogCategoryResponse? GetCategoryById(int id)
        {
            var category = _repository.GetById(id);
            if (category == null)
                return null;

            return _mapper.Map<BlogCategoryResponse>(category);
        }
    }
}

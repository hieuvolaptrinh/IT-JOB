using AutoMapper;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Mappers
{
    public class BlogMapper : Profile
    {
        public BlogMapper()
        {
            CreateMap<Blog, BlogResponse>()
                .ForMember(dest => dest.Author, opt => opt.MapFrom(src => src.User.FullName))
                .ForMember(dest => dest.Category, opt => opt.MapFrom(src => src.Category.Name))
                .ForMember(dest => dest.Date, opt => opt.MapFrom(src => src.CreatedAt));

            CreateMap<BlogCategory, BlogCategoryResponse>();
        }
    }
}

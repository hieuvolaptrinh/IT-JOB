using AutoMapper;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Mappers
{
    public class InteractionMapper : Profile
    {
        public InteractionMapper()
        {
            CreateMap<Interaction, InteractionResponse.CommentResponse>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.Id))
                .ForMember(dest => dest.Content, opt => opt.MapFrom(src => src.Content ?? string.Empty))
                .ForMember(dest => dest.CreatedAt, opt => opt.MapFrom(src => src.CreatedAt))
                .ForMember(dest => dest.User, opt => opt.MapFrom(src => src.User));

            CreateMap<User, PostResponse.UserResponse>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.Id))
                .ForMember(dest => dest.FullName, opt => opt.MapFrom(src => src.FullName ?? string.Empty))
                .ForMember(dest => dest.Avatar, opt => opt.MapFrom(src => src.Avatar ?? string.Empty));
        }
    }
}

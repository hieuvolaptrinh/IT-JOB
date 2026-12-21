using AutoMapper;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Mappers
{
    public class PostMapper: Profile
    {
        public PostMapper()
        {
            CreateMap<Post, PostResponse>()
                .ForMember(dest => dest.User, opt => opt.MapFrom(src => src.User))
                .ForMember(dest => dest.Company, opt => opt.MapFrom(src => src.Company))
                .ForMember(dest => dest.Interaction, opt => opt.MapFrom(src => new InteractionResponse
                {
                    TotalLikes = src.Interactions != null ? src.Interactions.Count(i => i.IsLiked == true) : 0,
                    TotalComments = src.Interactions != null ? src.Interactions.Count(i => !string.IsNullOrEmpty(i.Content)) : 0,
                    Comments = src.Interactions != null 
                        ? src.Interactions
                            .Where(i => !string.IsNullOrEmpty(i.Content))
                            .OrderByDescending(i => i.CreatedAt)
                            .Take(10)
                            .Select(i => new InteractionResponse.CommentResponse
                            {
                                Id = i.Id,
                                Content = i.Content ?? string.Empty,
                                IsLiked = i.IsLiked ?? false,
                                CreatedAt = i.CreatedAt ?? DateTime.Now,
                                User = new PostResponse.UserResponse
                                {
                                    Id = i.User.Id,
                                    FullName = i.User.FullName,
                                    Avatar = i.User.Avatar ?? string.Empty
                                }
                            }).ToList()
                        : new List<InteractionResponse.CommentResponse>()
                }));

            CreateMap<User, PostResponse.UserResponse>();

            CreateMap<Company, PostResponse.CompanyResponse>()
                .ForMember(dest => dest.Address, opt => opt.MapFrom(src => src.Address ?? string.Empty));
        }
    }
}

using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using AutoMapper;
namespace ITJOB_BE.Mappers
{
    public class FollowMapper: Profile
    {
        public FollowMapper()
        {
            CreateMap<FollowRequest, Follow>()
                .ForMember(dest => dest.CreatedAt, opt => opt.MapFrom(src => DateTime.Now))
                .ForMember(dest => dest.UpdatedAt, opt => opt.MapFrom(src => DateTime.Now));

        }
    }
}

using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using AutoMapper;
namespace ITJOB_BE.Mappers
{
    public class SkillMapper: Profile
    {
        public SkillMapper()
        {
            // Map từ DTO sang Entity khi tạo mới
            CreateMap<SkillRequest, Skill>()
                .ForMember(dest => dest.CreatedAt, opt => opt.MapFrom(src => DateTime.Now))
                .ForMember(dest => dest.UpdatedAt, opt => opt.MapFrom(src => DateTime.Now));

        }
    }
}

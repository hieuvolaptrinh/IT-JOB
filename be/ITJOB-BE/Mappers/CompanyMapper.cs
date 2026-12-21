using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using AutoMapper;
namespace ITJOB_BE.Mappers
{
    public class CompanyMapper: Profile
    {
        public CompanyMapper()
        {
            // Map từ DTO sang Entity khi tạo mới
            CreateMap<CompanyRequest, Company>()
                .ForMember(dest => dest.CreatedAt, opt => opt.MapFrom(src => DateTime.Now))
                .ForMember(dest => dest.UpdatedAt, opt => opt.MapFrom(src => DateTime.Now));

        }
    }
}

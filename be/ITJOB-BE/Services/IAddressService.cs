using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface IAddressService
    {
        Task<IEnumerable<ProvinceResponse>> GetAllProvincesAsync();
        Task<IEnumerable<WardResponse>> GetWardsByProvinceIdAsync(int provinceId);
    }
}

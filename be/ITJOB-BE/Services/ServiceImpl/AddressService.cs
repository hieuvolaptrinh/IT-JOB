using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class AddressService : IAddressService
    {
        private readonly IAddressRepository _addressRepository;

        public AddressService(IAddressRepository addressRepository)
        {
            _addressRepository = addressRepository;
        }

        public async Task<IEnumerable<ProvinceResponse>> GetAllProvincesAsync()
        {
            var provinces = await _addressRepository.GetAllProvincesAsync();
            return provinces.Select(p => new ProvinceResponse
            {
                Id = p.Id,
                Name = p.Name
            });
        }

        public async Task<IEnumerable<WardResponse>> GetWardsByProvinceIdAsync(int provinceId)
        {
            var wards = await _addressRepository.GetWardsByProvinceIdAsync(provinceId);
            return wards.Select(w => new WardResponse
            {
                Id = w.Id,
                ProvinceId = w.ProvinceId,
                Name = w.Name
            });
        }
    }
}

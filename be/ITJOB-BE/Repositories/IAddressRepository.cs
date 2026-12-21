using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories
{
    public interface IAddressRepository
    {
        Task<IEnumerable<Province>> GetAllProvincesAsync();
        Task<Province?> GetProvinceByIdAsync(int id);
        Task<IEnumerable<Ward>> GetWardsByProvinceIdAsync(int provinceId);
        Task<Ward?> GetWardByIdAsync(int id);
    }
}

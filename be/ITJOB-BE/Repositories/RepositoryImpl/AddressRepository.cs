using ITJOB_BE.Data;
using ITJOB_BE.Models;
using Microsoft.EntityFrameworkCore;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public class AddressRepository : IAddressRepository
    {
        private readonly ITJobDbContext _context;

        public AddressRepository(ITJobDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Province>> GetAllProvincesAsync()
        {
            return await _context.Provinces
                .OrderBy(p => p.Name)
                .ToListAsync();
        }

        public async Task<Province?> GetProvinceByIdAsync(int id)
        {
            return await _context.Provinces.FindAsync(id);
        }

        public async Task<IEnumerable<Ward>> GetWardsByProvinceIdAsync(int provinceId)
        {
            return await _context.Wards
                .Where(w => w.ProvinceId == provinceId)
                .OrderBy(w => w.Name)
                .ToListAsync();
        }

        public async Task<Ward?> GetWardByIdAsync(int id)
        {
            return await _context.Wards
                .Include(w => w.Province)
                .FirstOrDefaultAsync(w => w.Id == id);
        }
    }
}

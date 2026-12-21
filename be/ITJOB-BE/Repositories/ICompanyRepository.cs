using ITJOB_BE.Models;

namespace ITJOB_BE.Repositories.RepositoryImpl
{
    public interface ICompanyRepository
    {
        IQueryable<Company> GetAll();
        Company? GetById(int id);
        Company? GetByUserId(int userId);
        void Add(Company company);
        void Update(Company company);
        void Delete(Company company);
        bool SaveChanges();
    }
}

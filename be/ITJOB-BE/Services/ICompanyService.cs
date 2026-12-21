using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;

namespace ITJOB_BE.Services
{
    public interface ICompanyService
    {
        ResponseData<Company> GetCompanies(PaginationRequest pagination);

        ResponseData<CompanyLogoResponse> GetCompanyLogos(PaginationRequest pagination);

        Company? GetCompanyById(int id);

        Company CreateCompany(Company company);

        Company UpdateCompany(int id, Company updated);

        bool DeleteCompany(int id);

        // HR Company Management
        Company? GetCompanyByUserId(int userId);

        Task<string> UploadCompanyAvatarAsync(int companyId, IFormFile file);

        Task<string> UploadCompanyCoverImageAsync(int companyId, IFormFile file);

        Task<Company> UpdateCompanyFullAsync(int companyId, CompanyUpdateRequest request);
    }
}

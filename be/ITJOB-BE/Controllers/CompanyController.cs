using AutoMapper;
using ITJOB_BE.Models;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Services;
using ITJOB_BE.Attributes;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CompaniesController : ControllerBase
    {
        private readonly ICompanyService _service;
        private readonly IMapper _mapper;

        public CompaniesController(ICompanyService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        // GET /api/companies
        [HttpGet]
        public IActionResult GetCompanies([FromQuery] PaginationRequest pagination)
        {
            if (pagination.PageNumber <= 0) pagination.PageNumber = 1;
            if (pagination.PageSize <= 0) pagination.PageSize = 10;

            var result = _service.GetCompanies(pagination);
            return Ok(result);
        }

        // GET /api/companies/logos
        [HttpGet("logos")]
        public IActionResult GetCompanyLogos([FromQuery] PaginationRequest pagination)
        {
            if (pagination.PageNumber <= 0) pagination.PageNumber = 1;
            if (pagination.PageSize <= 0) pagination.PageSize = 10;

            var result = _service.GetCompanyLogos(pagination);
            return Ok(result);
        }

        // GET /api/companies/{id}
        [HttpGet("{id}")]
        public IActionResult GetCompanyById(int id)
        {
            var company = _service.GetCompanyById(id);
            if (company == null) return NotFound(new { message = "Company not found" });

            return Ok(company);
        }

        // POST /api/companies
        [HttpPost]
        [RequireRole("employer")]
        public IActionResult CreateCompany([FromBody] CompanyRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var company = _mapper.Map<Company>(request);

            var created = _service.CreateCompany(company);

            return CreatedAtAction(nameof(GetCompanyById), new { id = created.Id }, created);
        }

        // PUT /api/companies/{id}
        [HttpPut("{id}")]
        [RequireRole("employer")]
        public IActionResult UpdateCompany(int id, [FromBody] CompanyRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            try
            {
                var company = _mapper.Map<Company>(request);
                var updated = _service.UpdateCompany(id, company);
                return Ok(updated);
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        // DELETE /api/companies/{id}
        [HttpDelete("{id}")]
        [RequireRole("employer", "admin")]
        public IActionResult DeleteCompany(int id)
        {
            bool deleted = _service.DeleteCompany(id);
            if (!deleted)
                return NotFound(new { message = "Company not found" });

            return NoContent();
        }

        // ===== HR Company Management Endpoints =====

        // GET /api/companies/my-company - Lấy công ty của HR đang đăng nhập
        [HttpGet("my-company")]
        [RequireRole("employer")]
        public IActionResult GetMyCompany()
        {
            var userId = HttpContext.Items["UserId"] as int?;
            if (userId == null)
                return Unauthorized(new { message = "User not authenticated" });

            var company = _service.GetCompanyByUserId(userId.Value);
            if (company == null)
                return NotFound(new { message = "Bạn chưa được liên kết với công ty nào" });

            return Ok(company);
        }

        // POST /api/companies/upload-avatar - Upload ảnh đại diện công ty
        [HttpPost("upload-avatar")]
        [RequireRole("employer")]
        public async Task<IActionResult> UploadAvatar(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest(new { message = "Vui lòng chọn file ảnh" });

            var userId = HttpContext.Items["UserId"] as int?;
            if (userId == null)
                return Unauthorized(new { message = "User not authenticated" });

            var company = _service.GetCompanyByUserId(userId.Value);
            if (company == null)
                return NotFound(new { message = "Bạn chưa được liên kết với công ty nào" });

            try
            {
                var avatarUrl = await _service.UploadCompanyAvatarAsync(company.Id, file);
                return Ok(new { avatarUrl, message = "Upload ảnh đại diện thành công" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        // POST /api/companies/upload-cover - Upload ảnh bìa công ty
        [HttpPost("upload-cover")]
        [RequireRole("employer")]
        public async Task<IActionResult> UploadCoverImage(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest(new { message = "Vui lòng chọn file ảnh" });

            var userId = HttpContext.Items["UserId"] as int?;
            if (userId == null)
                return Unauthorized(new { message = "User not authenticated" });

            var company = _service.GetCompanyByUserId(userId.Value);
            if (company == null)
                return NotFound(new { message = "Bạn chưa được liên kết với công ty nào" });

            try
            {
                var coverImageUrl = await _service.UploadCompanyCoverImageAsync(company.Id, file);
                return Ok(new { coverImageUrl, message = "Upload ảnh bìa thành công" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        // PUT /api/companies/my-company - Cập nhật thông tin công ty
        [HttpPut("my-company")]
        [RequireRole("employer")]
        public async Task<IActionResult> UpdateMyCompany([FromBody] CompanyUpdateRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userId = HttpContext.Items["UserId"] as int?;
            if (userId == null)
                return Unauthorized(new { message = "User not authenticated" });

            var company = _service.GetCompanyByUserId(userId.Value);
            if (company == null)
                return NotFound(new { message = "Bạn chưa được liên kết với công ty nào" });

            try
            {
                var updatedCompany = await _service.UpdateCompanyFullAsync(company.Id, request);
                return Ok(new { data = updatedCompany, message = "Cập nhật thông tin công ty thành công" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
    }
}

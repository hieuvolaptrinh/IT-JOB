using ITJOB_BE.Services;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LocationsController : ControllerBase
    {
        private readonly IAddressService _addressService;

        public LocationsController(IAddressService addressService)
        {
            _addressService = addressService;
        }

        /// <summary>
        /// Lấy danh sách tất cả tỉnh/thành phố
        /// </summary>
        [HttpGet("provinces")]
        public async Task<IActionResult> GetProvinces()
        {
            try
            {
                var provinces = await _addressService.GetAllProvincesAsync();
                return Ok(new
                {
                    success = true,
                    message = "Lấy danh sách tỉnh/thành phố thành công",
                    data = provinces
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        /// <summary>
        /// Lấy danh sách quận/huyện theo tỉnh/thành phố
        /// </summary>
        [HttpGet("wards")]
        public async Task<IActionResult> GetWards([FromQuery] int provinceId)
        {
            try
            {
                if (provinceId <= 0)
                {
                    return BadRequest(new
                    {
                        success = false,
                        message = "ProvinceId không hợp lệ"
                    });
                }

                var wards = await _addressService.GetWardsByProvinceIdAsync(provinceId);
                return Ok(new
                {
                    success = true,
                    message = "Lấy danh sách quận/huyện thành công",
                    data = wards
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }
    }
}

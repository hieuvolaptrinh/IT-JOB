using ITJOB_BE.Services;
using Microsoft.AspNetCore.Mvc;

namespace ITJOB_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TestCloudController : ControllerBase
    {
        private readonly ICloudinaryService _cloudinaryService;

        public TestCloudController(ICloudinaryService cloudinaryService)
        {
            _cloudinaryService = cloudinaryService;
        }

     
        [HttpPost("upload-image")]
        public async Task<IActionResult> UploadImage(IFormFile file, [FromQuery] string folder = "itjob")
        {
            try
            {
                if (file == null || file.Length == 0)
                {
                    return BadRequest(new { success = false, message = "File không hợp lệ" });
                }

                var url = await _cloudinaryService.UploadImageAsync(file, folder);
                
                return Ok(new 
                { 
                    success = true, 
                    message = "Upload ảnh thành công",
                    data = new { url }
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpPost("upload-multiple-images")]
        public async Task<IActionResult> UploadMultipleImages([FromForm] List<IFormFile> files, [FromQuery] string folder = "itjob")
        {
            try
            {
                if (files == null || !files.Any())
                {
                    return BadRequest(new { success = false, message = "Không có file nào được chọn" });
                }

                var urls = await _cloudinaryService.UploadMultipleImagesAsync(files, folder);
                
                return Ok(new 
                { 
                    success = true, 
                    message = $"Upload thành công {urls.Count}/{files.Count} ảnh",
                    data = new { urls }
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpPost("upload-video")]
        public async Task<IActionResult> UploadVideo(IFormFile file, [FromQuery] string folder = "itjob/videos")
        {
            try
            {
                if (file == null || file.Length == 0)
                {
                    return BadRequest(new { success = false, message = "File không hợp lệ" });
                }

                var url = await _cloudinaryService.UploadVideoAsync(file, folder);
                
                return Ok(new 
                { 
                    success = true, 
                    message = "Upload video thành công",
                    data = new { url }
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpDelete("delete")]
        public async Task<IActionResult> DeleteAsset([FromQuery] string publicId, [FromQuery] string type = "image")
        {
            try
            {
                if (string.IsNullOrEmpty(publicId))
                {
                    return BadRequest(new { success = false, message = "Public ID không hợp lệ" });
                }

                bool success;
                if (type.ToLower() == "video")
                {
                    success = await _cloudinaryService.DeleteVideoAsync(publicId);
                }
                else
                {
                    success = await _cloudinaryService.DeleteImageAsync(publicId);
                }

                if (success)
                {
                    return Ok(new { success = true, message = "Xóa thành công" });
                }
                else
                {
                    return BadRequest(new { success = false, message = "Xóa thất bại" });
                }
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpDelete("delete-multiple")]
        public async Task<IActionResult> DeleteMultipleImages([FromBody] List<string> publicIds)
        {
            try
            {
                if (publicIds == null || !publicIds.Any())
                {
                    return BadRequest(new { success = false, message = "Danh sách public IDs không hợp lệ" });
                }

                var success = await _cloudinaryService.DeleteMultipleImagesAsync(publicIds);
                
                return Ok(new 
                { 
                    success = success, 
                    message = success ? "Xóa tất cả thành công" : "Một số ảnh xóa thất bại"
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { success = false, message = ex.Message });
            }
        }

        [HttpGet("test")]
        public IActionResult Test()
        {
            return Ok(new 
            { 
                success = true, 
                message = "Cloudinary service is working!",
                endpoints = new 
                {
                    uploadImage = "POST /api/testcloud/upload-image",
                    uploadMultiple = "POST /api/testcloud/upload-multiple-images",
                    uploadVideo = "POST /api/testcloud/upload-video",
                    delete = "DELETE /api/testcloud/delete?publicId={id}&type={image|video}",
                    deleteMultiple = "DELETE /api/testcloud/delete-multiple"
                }
            });
        }
    }
}

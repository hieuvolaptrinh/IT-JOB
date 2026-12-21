
using CloudinaryDotNet;
using CloudinaryDotNet.Actions;

namespace ITJOB_BE.Services.ServiceImpl
{
    // Service để tương tác với Cloudinary
    public class CloudinaryService : ICloudinaryService
    {
        private readonly Cloudinary _cloudinary;
        private readonly ILogger<CloudinaryService> _logger;

        public CloudinaryService(IConfiguration configuration, ILogger<CloudinaryService> logger)
        {
            _logger = logger;
            
            // Lấy CLOUDINARY_URL từ ENV trước, sau đó từ appsettings.json
            var cloudinaryUrl = Environment.GetEnvironmentVariable("CLOUDINARY_URL") 
                ?? configuration["CLOUDINARY:CLOUDINARY_URL"];
            
            if (string.IsNullOrEmpty(cloudinaryUrl))
            {
                throw new ArgumentException("CLOUDINARY_URL không được cấu hình trong ENV hoặc appsettings.json");
            }

            _cloudinary = new Cloudinary(cloudinaryUrl);
            _cloudinary.Api.Secure = true;
        }

        public async Task<string> UploadImageAsync(IFormFile file, string folder = "itjob")
        {
            try
            {
                if (file == null || file.Length == 0)
                {
                    throw new ArgumentException("File không hợp lệ");
                }

                // Kiểm tra định dạng file
                var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
                var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
                
                if (!allowedExtensions.Contains(extension))
                {
                    throw new ArgumentException("Chỉ chấp nhận file ảnh (jpg, jpeg, png, gif, webp)");
                }

                // Tạo tên file unique
                var fileName = $"{Guid.NewGuid()}{extension}";

                using var stream = file.OpenReadStream();
                
                var uploadParams = new ImageUploadParams()
                {
                    File = new FileDescription(fileName, stream),
                    Folder = folder,
                    UseFilename = true,
                    UniqueFilename = true,
                    Overwrite = false,
                    Transformation = new Transformation().Quality("auto").FetchFormat("auto")
                };

                var uploadResult = await _cloudinary.UploadAsync(uploadParams);

                if (uploadResult.Error != null)
                {
                    _logger.LogError($"Cloudinary upload error: {uploadResult.Error.Message}");
                    throw new Exception($"Upload thất bại: {uploadResult.Error.Message}");
                }

                _logger.LogInformation($"Uploaded image: {uploadResult.SecureUrl}");
                return uploadResult.SecureUrl.ToString();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error uploading image: {ex.Message}");
                throw;
            }
        }


        public async Task<bool> DeleteImageAsync(string publicId)
        {
            try
            {
                if (string.IsNullOrEmpty(publicId))
                {
                    return false;
                }

                var deleteParams = new DeletionParams(publicId)
                {
                    ResourceType = ResourceType.Image
                };

                var result = await _cloudinary.DestroyAsync(deleteParams);

                if (result.Result == "ok" || result.Result == "not found")
                {
                    _logger.LogInformation($"Deleted image: {publicId}");
                    return true;
                }

                _logger.LogWarning($"Delete image failed: {result.Result}");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error deleting image: {ex.Message}");
                return false;
            }
        }

        public async Task<List<string>> UploadMultipleImagesAsync(List<IFormFile> files, string folder = "itjob")
        {
            var urls = new List<string>();

            if (files == null || !files.Any())
            {
                return urls;
            }

            foreach (var file in files)
            {
                try
                {
                    var url = await UploadImageAsync(file, folder);
                    urls.Add(url);
                }
                catch (Exception ex)
                {
                    _logger.LogError($"Error uploading file {file.FileName}: {ex.Message}");
                    // Continue với các file khác
                }
            }

            return urls;
        }

        public async Task<bool> DeleteMultipleImagesAsync(List<string> publicIds)
        {
            if (publicIds == null || !publicIds.Any())
            {
                return true;
            }

            var allSuccess = true;

            foreach (var publicId in publicIds)
            {
                try
                {
                    var success = await DeleteImageAsync(publicId);
                    if (!success)
                    {
                        allSuccess = false;
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError($"Error deleting image {publicId}: {ex.Message}");
                    allSuccess = false;
                }
            }

            return allSuccess;
        }

        public async Task<string> UploadVideoAsync(IFormFile file, string folder = "itjob/videos")
        {
            try
            {
                if (file == null || file.Length == 0)
                {
                    throw new ArgumentException("File không hợp lệ");
                }

                // Kiểm tra định dạng video
                var allowedExtensions = new[] { ".mp4", ".mov", ".avi", ".mkv", ".webm" };
                var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
                
                if (!allowedExtensions.Contains(extension))
                {
                    throw new ArgumentException("Chỉ chấp nhận file video (mp4, mov, avi, mkv, webm)");
                }

                var fileName = $"{Guid.NewGuid()}{extension}";

                using var stream = file.OpenReadStream();
                
                var uploadParams = new VideoUploadParams()
                {
                    File = new FileDescription(fileName, stream),
                    Folder = folder,
                    UseFilename = true,
                    UniqueFilename = true,
                    Overwrite = false
                };

                var uploadResult = await _cloudinary.UploadAsync(uploadParams);

                if (uploadResult.Error != null)
                {
                    _logger.LogError($"Cloudinary video upload error: {uploadResult.Error.Message}");
                    throw new Exception($"Upload video thất bại: {uploadResult.Error.Message}");
                }

                _logger.LogInformation($"Uploaded video: {uploadResult.SecureUrl}");
                return uploadResult.SecureUrl.ToString();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error uploading video: {ex.Message}");
                throw;
            }
        }

        public async Task<bool> DeleteVideoAsync(string publicId)
        {
            try
            {
                if (string.IsNullOrEmpty(publicId))
                {
                    return false;
                }

                var deleteParams = new DeletionParams(publicId)
                {
                    ResourceType = ResourceType.Video
                };

                var result = await _cloudinary.DestroyAsync(deleteParams);

                if (result.Result == "ok" || result.Result == "not found")
                {
                    _logger.LogInformation($"Deleted video: {publicId}");
                    return true;
                }

                _logger.LogWarning($"Delete video failed: {result.Result}");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error deleting video: {ex.Message}");
                return false;
            }
        }

        public async Task<string> UploadFileAsync(IFormFile file, string folder = "itjob/files")
        {
            try
            {
                if (file == null || file.Length == 0)
                {
                    throw new ArgumentException("File không hợp lệ");
                }

                // Lấy extension của file
                var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
                
                // Kiểm tra kích thước file (max 10MB)
                if (file.Length > 10 * 1024 * 1024)
                {
                    throw new ArgumentException("File không được vượt quá 10MB");
                }

                var fileName = $"{Guid.NewGuid()}{extension}";

                using var stream = file.OpenReadStream();
                
                var uploadParams = new RawUploadParams()
                {
                    File = new FileDescription(fileName, stream),
                    Folder = folder,
                    UseFilename = true,
                    UniqueFilename = true,
                    Overwrite = false
                };

                var uploadResult = await _cloudinary.UploadAsync(uploadParams);

                if (uploadResult.Error != null)
                {
                    _logger.LogError($"Cloudinary file upload error: {uploadResult.Error.Message}");
                    throw new Exception($"Upload file thất bại: {uploadResult.Error.Message}");
                }

                _logger.LogInformation($"Uploaded file: {uploadResult.SecureUrl}");
                return uploadResult.SecureUrl.ToString();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error uploading file: {ex.Message}");
                throw;
            }
        }

        public async Task<bool> DeleteFileAsync(string publicId)
        {
            try
            {
                if (string.IsNullOrEmpty(publicId))
                {
                    return false;
                }

                var deleteParams = new DeletionParams(publicId)
                {
                    ResourceType = ResourceType.Raw
                };

                var result = await _cloudinary.DestroyAsync(deleteParams);

                if (result.Result == "ok" || result.Result == "not found")
                {
                    _logger.LogInformation($"Deleted file: {publicId}");
                    return true;
                }

                _logger.LogWarning($"Delete file failed: {result.Result}");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error deleting file: {ex.Message}");
                return false;
            }
        }

        public static string GetPublicIdFromUrl(string cloudinaryUrl)
        {
            try
            {
                if (string.IsNullOrEmpty(cloudinaryUrl))
                    return string.Empty;

                var uri = new Uri(cloudinaryUrl);
                var segments = uri.AbsolutePath.Split('/');
                
                // Tìm index của "upload"
                var uploadIndex = Array.IndexOf(segments, "upload");
                
                if (uploadIndex == -1 || uploadIndex >= segments.Length - 2)
                    return string.Empty;

                // Lấy phần sau "upload" và version (nếu có)
                var publicIdParts = segments.Skip(uploadIndex + 2).ToArray();
                var publicId = string.Join("/", publicIdParts);
                
                // Loại bỏ extension
                var lastDotIndex = publicId.LastIndexOf('.');
                if (lastDotIndex > 0)
                {
                    publicId = publicId.Substring(0, lastDotIndex);
                }

                return publicId;
            }
            catch
            {
                return string.Empty;
            }
        }
    }
}

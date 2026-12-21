namespace ITJOB_BE.Services
{
    public interface ICloudinaryService
    {
        Task<string> UploadImageAsync(IFormFile file, string folder = "itjob");
        Task<bool> DeleteImageAsync(string publicId);
        Task<List<string>> UploadMultipleImagesAsync(List<IFormFile> files, string folder = "itjob");
        Task<bool> DeleteMultipleImagesAsync(List<string> publicIds);
        Task<string> UploadVideoAsync(IFormFile file, string folder = "itjob/videos");
        Task<bool> DeleteVideoAsync(string publicId);
        Task<string> UploadFileAsync(IFormFile file, string folder = "itjob/files");
        Task<bool> DeleteFileAsync(string publicId);
    }
}

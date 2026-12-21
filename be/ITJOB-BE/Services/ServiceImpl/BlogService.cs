using AutoMapper;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class BlogService : IBlogService
    {
        private readonly IBlogRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICloudinaryService _cloudinaryService;

        public BlogService(IBlogRepository repository, IMapper mapper, ICloudinaryService cloudinaryService)
        {
            _repository = repository;
            _mapper = mapper;
            _cloudinaryService = cloudinaryService;
        }

        public ResponseData<BlogResponse> GetAllBlogs(PaginationRequest request, int? categoryId = null)
        {
            var blogs = _repository.GetAll(request.PageNumber, request.PageSize, out int totalItems, categoryId);
            var blogResponses = _mapper.Map<List<BlogResponse>>(blogs);

            return new ResponseData<BlogResponse>(blogResponses, totalItems, request.PageNumber, request.PageSize);
        }

        public BlogResponse? GetBlogById(int id)
        {
            var blog = _repository.GetById(id);
            if (blog == null)
                return null;

            return _mapper.Map<BlogResponse>(blog);
        }

        public ResponseData<BlogResponse> GetBlogsByUserId(int userId, PaginationRequest request)
        {
            var blogs = _repository.GetByUserId(userId, request.PageNumber, request.PageSize, out int totalItems);
            var blogResponses = _mapper.Map<List<BlogResponse>>(blogs);

            return new ResponseData<BlogResponse>(blogResponses, totalItems, request.PageNumber, request.PageSize);
        }

        public async Task<BlogResponse?> CreateBlog(BlogCreateRequest request)
        {
            // Upload image nếu có
            string? imageUrl = null;
            if (request.Image != null)
            {
                imageUrl = await _cloudinaryService.UploadImageAsync(request.Image, "itjob/blogs");
            }

            var blog = new Blog
            {
                UserId = request.UserId,
                CategoryId = request.CategoryId,
                Title = request.Title,
                Excerpt = request.Excerpt,
                Content = request.Content,
                ReadTime = request.ReadTime,
                Image = imageUrl,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            _repository.Add(blog);
            _repository.SaveChanges();

            var newBlog = _repository.GetById(blog.Id);
            if (newBlog == null)
                return null;

            return _mapper.Map<BlogResponse>(newBlog);
        }

        public async Task<BlogResponse?> UpdateBlog(int id, BlogUpdateRequest request)
        {
            var blog = _repository.GetById(id);
            if (blog == null)
                return null;

            // Update các field nếu có
            if (request.CategoryId.HasValue)
                blog.CategoryId = request.CategoryId.Value;

            if (!string.IsNullOrEmpty(request.Title))
                blog.Title = request.Title;

            if (request.Excerpt != null)
                blog.Excerpt = request.Excerpt;

            if (!string.IsNullOrEmpty(request.Content))
                blog.Content = request.Content;

            if (request.ReadTime != null)
                blog.ReadTime = request.ReadTime;

            // Nếu có image mới, xóa ảnh cũ và upload ảnh mới
            if (request.Image != null)
            {
                // Xóa ảnh cũ trên Cloudinary nếu có
                if (!string.IsNullOrEmpty(blog.Image))
                {
                    var publicId = CloudinaryService.GetPublicIdFromUrl(blog.Image);
                    if (!string.IsNullOrEmpty(publicId))
                    {
                        await _cloudinaryService.DeleteImageAsync(publicId);
                    }
                }

                // Upload ảnh mới
                blog.Image = await _cloudinaryService.UploadImageAsync(request.Image, "itjob/blogs");
            }

            blog.UpdatedAt = DateTime.Now;

            _repository.Update(blog);
            _repository.SaveChanges();

            var updatedBlog = _repository.GetById(id);
            if (updatedBlog == null)
                return null;

            return _mapper.Map<BlogResponse>(updatedBlog);
        }

        public bool DeleteBlog(int id)
        {
            var blog = _repository.GetById(id);
            if (blog == null)
                return false;

            // Xóa ảnh trên Cloudinary nếu có
            if (!string.IsNullOrEmpty(blog.Image))
            {
                var publicId = CloudinaryService.GetPublicIdFromUrl(blog.Image);
                if (!string.IsNullOrEmpty(publicId))
                {
                    _cloudinaryService.DeleteImageAsync(publicId);
                }
            }

            _repository.Delete(blog);
            _repository.SaveChanges();
            return true;
        }
    }
}

using AutoMapper;
using ITJOB_BE.Data;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Mappers;
using ITJOB_BE.Models;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class PostService : IPostService
    {
        private readonly IPostRepository _repository;
        private readonly IInteractionRepository _interactionRepository;
        private readonly IMapper _mapper;
        private readonly ICloudinaryService _cloudinaryService;
        private readonly ITJobDbContext _context;

        public PostService(
            IPostRepository repository, 
            IInteractionRepository interactionRepository,
            IMapper mapper, 
            ICloudinaryService cloudinaryService,
            ITJobDbContext context)
        {
            _repository = repository;
            _interactionRepository = interactionRepository;
            _mapper = mapper;
            _cloudinaryService = cloudinaryService;
            _context = context;
        }

        public ResponseData<PostResponse> GetAllPosts(PaginationRequest request, int? currentUserId = null)
        {
            var posts = _repository.GetAll(request.PageNumber, request.PageSize, out int totalItems);
            var postResponses = MapPostsToResponses(posts, currentUserId);

            return new ResponseData<PostResponse>(postResponses, totalItems, request.PageNumber, request.PageSize);
        }

        public PostResponse? GetPostById(int id, int? currentUserId = null)
        {
            var post = _repository.GetById(id);
            if (post == null)
                return null;

            return MapPostToResponse(post, currentUserId);
        }

        public ResponseData<PostResponse> GetPostsByUserId(int userId, PaginationRequest request, int? currentUserId = null)
        {
            var posts = _repository.GetByUserId(userId, request.PageNumber, request.PageSize, out int totalItems);
            var postResponses = MapPostsToResponses(posts, currentUserId);

            return new ResponseData<PostResponse>(postResponses, totalItems, request.PageNumber, request.PageSize);
        }

        public ResponseData<PostResponse> GetPostsByCompanyId(int companyId, PaginationRequest request, int? currentUserId = null)
        {
            var posts = _repository.GetByCompanyId(companyId, request.PageNumber, request.PageSize, out int totalItems);
            var postResponses = MapPostsToResponses(posts, currentUserId);

            return new ResponseData<PostResponse>(postResponses, totalItems, request.PageNumber, request.PageSize);
        }

        public async Task<PostResponse?> CreatePost(PostCreateRequest request)
        {
            if ((request.UserId.HasValue && request.CompanyId.HasValue) ||
                (!request.UserId.HasValue && !request.CompanyId.HasValue))
            {
                return null;
            }

            var post = new Post
            {
                Content = request.Content,
                UserId = request.UserId ?? 0,
                CompanyId = request.CompanyId,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            _repository.Add(post);
            _repository.SaveChanges();

            // Upload images if any
            if (request.Images != null && request.Images.Any())
            {
                foreach (var image in request.Images)
                {
                    var imageUrl = await _cloudinaryService.UploadImageAsync(image, "itjob/posts/images");
                    var attachment = new Attachment
                    {
                        PostId = post.Id,
                        FileUrl = imageUrl,
                        FileType = "image"
                    };
                    _context.Attachments.Add(attachment);
                }
            }

            // Upload video if any
            if (request.Video != null)
            {
                var videoUrl = await _cloudinaryService.UploadVideoAsync(request.Video, "itjob/posts/videos");
                var attachment = new Attachment
                {
                    PostId = post.Id,
                    FileUrl = videoUrl,
                    FileType = "video"
                };
                _context.Attachments.Add(attachment);
            }

            _context.SaveChanges();

            var newPost = _repository.GetById(post.Id);
            if (newPost == null)
                return null;

            return MapPostToResponse(newPost, request.UserId);
        }

        public PostResponse? UpdatePost(int id, PostRequest request)
        {
            var post = _repository.GetById(id);
            if (post == null)
                return null;

            if ((request.UserId.HasValue && request.CompanyId.HasValue) ||
                (!request.UserId.HasValue && !request.CompanyId.HasValue))
            {
                return null;
            }

            if (post.UserId > 0)
            {
                if (request.UserId != post.UserId)
                {
                    Console.WriteLine("User mismatch");
                    return null;
                }
            }
            else if (post.CompanyId.HasValue && post.CompanyId.Value > 0)
            {
                if (request.CompanyId != post.CompanyId)
                {
                    Console.WriteLine("Company mismatch");
                    return null;
                }
            }

            post.Content = request.Content;
            post.UpdatedAt = DateTime.Now;

            _repository.SaveChanges();

            var updatedPost = _repository.GetById(id);
            if (updatedPost == null)
                return null;

            return MapPostToResponse(updatedPost, request.UserId);
        }

        public async Task<PostResponse?> UpdatePostWithAttachments(int id, PostUpdateRequest request)
        {
            var post = _repository.GetById(id);
            if (post == null)
                return null;

            // Update content if provided
            if (!string.IsNullOrEmpty(request.Content))
            {
                post.Content = request.Content;
            }

            post.UpdatedAt = DateTime.Now;

            // Nếu có ảnh/video mới, xóa tất cả attachments cũ
            if ((request.Images != null && request.Images.Any()) || request.Video != null)
            {
                var existingAttachments = _context.Attachments.Where(a => a.PostId == id).ToList();

                foreach (var attachment in existingAttachments)
                {
                    // Xóa file trên Cloudinary
                    var publicId = CloudinaryService.GetPublicIdFromUrl(attachment.FileUrl);
                    if (!string.IsNullOrEmpty(publicId))
                    {
                        if (attachment.FileType == "video")
                            await _cloudinaryService.DeleteVideoAsync(publicId);
                        else
                            await _cloudinaryService.DeleteImageAsync(publicId);
                    }

                    _context.Attachments.Remove(attachment);
                }

                // Upload ảnh mới
                if (request.Images != null && request.Images.Any())
                {
                    foreach (var image in request.Images)
                    {
                        var imageUrl = await _cloudinaryService.UploadImageAsync(image, "itjob/posts/images");
                        var attachment = new Attachment
                        {
                            PostId = post.Id,
                            FileUrl = imageUrl,
                            FileType = "image"
                        };
                        _context.Attachments.Add(attachment);
                    }
                }

                // Upload video mới
                if (request.Video != null)
                {
                    var videoUrl = await _cloudinaryService.UploadVideoAsync(request.Video, "itjob/posts/videos");
                    var attachment = new Attachment
                    {
                        PostId = post.Id,
                        FileUrl = videoUrl,
                        FileType = "video"
                    };
                    _context.Attachments.Add(attachment);
                }
            }

            _repository.SaveChanges();
            _context.SaveChanges();

            var updatedPost = _repository.GetById(id);
            if (updatedPost == null)
                return null;

            return MapPostToResponse(updatedPost, post.UserId);
        }

        public bool DeletePost(int id)
        {
            var post = _repository.GetById(id);
            if (post == null)
                return false;

            // Delete attachments from cloud
            if (post.Attachments != null && post.Attachments.Any())
            {
                foreach (var attachment in post.Attachments)
                {
                    var publicId = CloudinaryService.GetPublicIdFromUrl(attachment.FileUrl);
                    if (!string.IsNullOrEmpty(publicId))
                    {
                        if (attachment.FileType == "video")
                            _cloudinaryService.DeleteVideoAsync(publicId);
                        else
                            _cloudinaryService.DeleteImageAsync(publicId);
                    }
                }
            }

            _repository.Delete(post);
            _repository.SaveChanges();
            return true;
        }

        private List<PostResponse> MapPostsToResponses(IEnumerable<Post> posts, int? currentUserId)
        {
            return posts.Select(p => MapPostToResponse(p, currentUserId)).ToList();
        }

        private PostResponse MapPostToResponse(Post post, int? currentUserId)
        {
            var isLikedByCurrentUser = currentUserId.HasValue 
                ? _interactionRepository.GetLikeByPostAndUser(post.Id, currentUserId.Value) != null 
                : false;

            return new PostResponse
            {
                Id = post.Id,
                Content = post.Content ?? string.Empty,
                CreatedAt = post.CreatedAt ?? DateTime.Now,
                UpdatedAt = post.UpdatedAt ?? DateTime.Now,
                User = post.User != null ? new PostResponse.UserResponse
                {
                    Id = post.User.Id,
                    FullName = post.User.FullName,
                    Avatar = post.User.Avatar ?? string.Empty
                } : null,
                Company = post.Company != null ? new PostResponse.CompanyResponse
                {
                    Id = post.Company.Id,
                    Name = post.Company.Name,
                    Avatar = post.Company.Avatar ?? string.Empty,
                    Address = post.Company.Address ?? string.Empty
                } : null,
                Attachments = post.Attachments?.Select(a => new AttachmentResponse
                {
                    Id = a.Id,
                    FileUrl = a.FileUrl,
                    FileType = a.FileType ?? "image"
                }).ToList() ?? new List<AttachmentResponse>(),
                Interaction = new InteractionResponse
                {
                    TotalLikes = post.Interactions?.Count(i => i.IsLiked == true) ?? 0,
                    TotalComments = post.Interactions?.Count(i => !string.IsNullOrEmpty(i.Content)) ?? 0,
                    IsLikedByCurrentUser = isLikedByCurrentUser,
                    Comments = post.Interactions?
                        .Where(i => !string.IsNullOrEmpty(i.Content))
                        .OrderByDescending(i => i.CreatedAt)
                        .Take(3) // Only 3 recent comments by default
                        .Select(i => new InteractionResponse.CommentResponse
                        {
                            Id = i.Id,
                            Content = i.Content ?? string.Empty,
                            IsLiked = i.IsLiked ?? false,
                            CreatedAt = i.CreatedAt ?? DateTime.Now,
                            User = new PostResponse.UserResponse
                            {
                                Id = i.User.Id,
                                FullName = i.User.FullName,
                                Avatar = i.User.Avatar ?? string.Empty
                            },
                            Attachments = i.Attachments?.Select(a => new AttachmentResponse
                            {
                                Id = a.Id,
                                FileUrl = a.FileUrl,
                                FileType = a.FileType ?? "image"
                            }).ToList() ?? new List<AttachmentResponse>()
                        }).ToList() ?? new List<InteractionResponse.CommentResponse>()
                }
            };
        }
    }
}

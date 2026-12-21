using AutoMapper;
using ITJOB_BE.Data;
using ITJOB_BE.Dtos.Requests;
using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;
using ITJOB_BE.Repositories;

namespace ITJOB_BE.Services.ServiceImpl
{
    public class InteractionService : IInteractionService
    {
        private readonly IInteractionRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICloudinaryService _cloudinaryService;
        private readonly ITJobDbContext _context;

        public InteractionService(
            IInteractionRepository repository, 
            IMapper mapper, 
            ICloudinaryService cloudinaryService,
            ITJobDbContext context)
        {
            _repository = repository;
            _mapper = mapper;
            _cloudinaryService = cloudinaryService;
            _context = context;
        }

        public ResponseData<InteractionResponse.CommentResponse> GetByPostId(int postId, int pageNumber = 1, int pageSize = 10)
        {
            var interactions = _repository.GetByPostId(postId, pageNumber, pageSize, out int totalComments);

            var comments = interactions
                .Select(i => new InteractionResponse.CommentResponse
                {
                    Id = i.Id,
                    Content = i.Content ?? string.Empty,
                    IsLiked = i.IsLiked ?? false,
                    CreatedAt = i.CreatedAt ?? DateTime.Now,
                    User = _mapper.Map<PostResponse.UserResponse>(i.User),
                    Attachments = i.Attachments?.Select(a => new AttachmentResponse
                    {
                        Id = a.Id,
                        FileUrl = a.FileUrl,
                        FileType = a.FileType ?? "image"
                    }).ToList() ?? new List<AttachmentResponse>()
                })
                .ToList();

            return new ResponseData<InteractionResponse.CommentResponse>(comments, totalComments, pageNumber, pageSize);
        }

        public LikeResponse ToggleLike(int postId, int userId)
        {
            var existingLike = _repository.GetLikeByPostAndUser(postId, userId);

            if (existingLike != null)
            {
                // Unlike - remove the like
                _repository.Delete(existingLike);
                _repository.SaveChanges();

                return new LikeResponse
                {
                    PostId = postId,
                    UserId = userId,
                    IsLiked = false,
                    TotalLikes = _repository.GetTotalLikes(postId)
                };
            }
            else
            {
                // Like - add new like
                var interaction = new Interaction
                {
                    PostId = postId,
                    UserId = userId,
                    IsLiked = true,
                    Content = null,
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now
                };

                _repository.Add(interaction);
                _repository.SaveChanges();

                return new LikeResponse
                {
                    PostId = postId,
                    UserId = userId,
                    IsLiked = true,
                    TotalLikes = _repository.GetTotalLikes(postId)
                };
            }
        }

        public async Task<InteractionResponse.CommentResponse?> AddComment(CommentRequest request, List<IFormFile>? attachments = null)
        {
            var interaction = new Interaction
            {
                PostId = request.PostId,
                UserId = request.UserId,
                IsLiked = false,
                Content = request.Content,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            _repository.Add(interaction);
            _repository.SaveChanges();

            // Upload attachments if any
            if (attachments != null && attachments.Any())
            {
                foreach (var file in attachments)
                {
                    string fileUrl;
                    string fileType;

                    if (file.ContentType.StartsWith("video/"))
                    {
                        fileUrl = await _cloudinaryService.UploadVideoAsync(file, "itjob/comments/videos");
                        fileType = "video";
                    }
                    else
                    {
                        fileUrl = await _cloudinaryService.UploadImageAsync(file, "itjob/comments/images");
                        fileType = "image";
                    }

                    var attachment = new Attachment
                    {
                        InteractionId = interaction.Id,
                        FileUrl = fileUrl,
                        FileType = fileType
                    };

                    _context.Attachments.Add(attachment);
                }
                _context.SaveChanges();
            }

            // Get the created comment with user info
            var createdComment = _repository.GetById(interaction.Id);
            if (createdComment == null)
                return null;

            return new InteractionResponse.CommentResponse
            {
                Id = createdComment.Id,
                Content = createdComment.Content ?? string.Empty,
                IsLiked = createdComment.IsLiked ?? false,
                CreatedAt = createdComment.CreatedAt ?? DateTime.Now,
                User = _mapper.Map<PostResponse.UserResponse>(createdComment.User),
                Attachments = createdComment.Attachments?.Select(a => new AttachmentResponse
                {
                    Id = a.Id,
                    FileUrl = a.FileUrl,
                    FileType = a.FileType ?? "image"
                }).ToList() ?? new List<AttachmentResponse>()
            };
        }

        public bool DeleteComment(int commentId, int userId)
        {
            var comment = _repository.GetById(commentId);
            if (comment == null || comment.UserId != userId)
                return false;

            // Delete attachments from cloud
            if (comment.Attachments != null && comment.Attachments.Any())
            {
                foreach (var attachment in comment.Attachments)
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

            _repository.Delete(comment);
            _repository.SaveChanges();
            return true;
        }

        public bool IsLikedByUser(int postId, int userId)
        {
            return _repository.GetLikeByPostAndUser(postId, userId) != null;
        }
    }
}

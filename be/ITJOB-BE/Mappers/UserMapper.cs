using ITJOB_BE.Dtos.Responses;
using ITJOB_BE.Models;

namespace ITJOB_BE.Mappers
{
    public static class UserMapper
    {
        public static UserResponse ToUserResponse(this User user)
        {
            return new UserResponse
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email,
                Phone = user.Phone,
                Gender = user.Gender,
                DateOfBirth = user.DateOfBirth,
                Avatar = user.Avatar ?? string.Empty,
                CoverImage = user.CoverImage ?? string.Empty,
                CvUrl = user.CvUrl,
                Role = user.Role ?? "user"
            };
        }
    }
}

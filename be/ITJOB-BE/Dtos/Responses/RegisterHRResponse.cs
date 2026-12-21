namespace ITJOB_BE.Dtos.Responses
{
    public class RegisterHRResponse
    {
        public string AccessToken { get; set; } = string.Empty;
        public string RefreshToken { get; set; } = string.Empty;
        public UserResponse? User { get; set; }
        public CompanyResponse? Company { get; set; }
    }
}

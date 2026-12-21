using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace ITJOB_BE.Attributes
{
    [AttributeUsage(AttributeTargets.Method | AttributeTargets.Class, AllowMultiple = false)]
    public class RequireRoleAttribute : Attribute, IAuthorizationFilter
    {
        private readonly string[] _allowedRoles;

        public RequireRoleAttribute(params string[] roles)
        {
            _allowedRoles = roles;
        }

        public void OnAuthorization(AuthorizationFilterContext context)
        {
            // Lấy role từ query parameter
            var roleQuery = context.HttpContext.Request.Query["role"].FirstOrDefault();

            if (string.IsNullOrEmpty(roleQuery))
            {
                context.Result = new BadRequestObjectResult(new
                {
                    message = "Role parameter is missing. Please provide 'role' in query string."
                });
                return;
            }

            // Kiểm tra role có trong danh sách cho phép không
            if (!_allowedRoles.Contains(roleQuery.ToLower()))
            {
                context.Result = new ObjectResult(new
                {
                    message = $"Access denied. Required roles: {string.Join(", ", _allowedRoles)}. Your role: {roleQuery}"
                })
                {
                    StatusCode = 403
                };
                return;
            }

            // Lấy UserId từ Authorization header (JWT token)
            var authHeader = context.HttpContext.Request.Headers["Authorization"].FirstOrDefault();
            if (!string.IsNullOrEmpty(authHeader) && authHeader.StartsWith("Bearer "))
            {
                var token = authHeader.Substring(7);
                try
                {
                    var handler = new JwtSecurityTokenHandler();
                    var jwtToken = handler.ReadJwtToken(token);
                    
                    // Lấy UserId từ claims
                    var userIdClaim = jwtToken.Claims.FirstOrDefault(c => 
                        c.Type == ClaimTypes.NameIdentifier || 
                        c.Type == "nameid" ||
                        c.Type == "sub");
                    
                    if (userIdClaim != null && int.TryParse(userIdClaim.Value, out int userId))
                    {
                        context.HttpContext.Items["UserId"] = userId;
                    }
                }
                catch
                {
                    // Ignore token parsing errors for now, will be handled by API logic
                }
            }
        }
    }
}

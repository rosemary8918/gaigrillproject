using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly BackendDbContext _context;
        private readonly PasswordHasher<User> _passwordHasher;
        private readonly IConfiguration _config;

        public LoginController(BackendDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
            _passwordHasher = new PasswordHasher<User>();
        }

        // --- Login ---
        [HttpPost]
        public IActionResult Login(Login login)
        {
            var user = _context.Users.FirstOrDefault(u => u.Username == login.Username);
            if (user == null)
                return Unauthorized("Invalid username or password.");

            var result = _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, login.Password);
            if (result == PasswordVerificationResult.Failed)
                return Unauthorized("Invalid username or password.");

            var token = GenerateJwtToken(user);

            return Ok(new
            {
                token,
                username = user.Username,
                email = user.Email
            });
        }

        // --- Forgot Password ---
        [HttpPost("forgot-password")]
        public IActionResult ForgotPassword([FromBody] string email)
        {
            var user = _context.Users.FirstOrDefault(u => u.Email == email);
            if (user == null)
                return NotFound("User not found.");

            user.ResetToken = Guid.NewGuid().ToString();
            _context.SaveChanges();

            // In real apps, send token by email
            return Ok(new { message = "Reset token created", token = user.ResetToken });
        }

        // --- Reset Password ---
        [HttpPost("reset-password")]
        public IActionResult ResetPassword(string token, string newPassword)
        {
            var user = _context.Users.FirstOrDefault(u => u.ResetToken == token);
            if (user == null)
                return BadRequest("Invalid token.");

            user.PasswordHash = _passwordHasher.HashPassword(user, newPassword);
            user.ResetToken = null;
            _context.SaveChanges();

            return Ok("Password updated successfully.");
        }


        [HttpGet("profile")]
        [Authorize]  // <-- only authenticated users can access
        public IActionResult GetProfile()
        {
            var username = User.Identity.Name;
            var user = _context.Users.FirstOrDefault(u => u.Username == username);
            if (user == null)
                return NotFound();

            return Ok(new
            {
                username = user.Username,
                email = user.Email
            });
        }

        // --- JWT Generator ---
        private string GenerateJwtToken(User user)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.Name, user.Username)
            };

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}

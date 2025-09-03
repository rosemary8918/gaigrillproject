using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Identity;
using System.Threading.Tasks;
using System.Linq;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SignupController : ControllerBase
    {
        private readonly BackendDbContext _context;

        public SignupController(BackendDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> Signup(Signup model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (model.Password != model.ConfirmPassword)
                return BadRequest("Passwords do not match.");

            // Check if username already exists
            if (_context.Users.Any(u => u.Username == model.Username))
                return BadRequest("Username already taken.");

            var hasher = new PasswordHasher<User>();
            var user = new User
            {
                Username = model.Username,
                Email = model.Email,  // optional, if your frontend sends it
            };
            user.PasswordHash = hasher.HashPassword(user, model.Password);

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Registration successful" });
        }
    }
}

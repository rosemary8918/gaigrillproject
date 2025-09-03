using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Signup
    {
        [EmailAddress]
        public string Email { get; set; }   // Optional in DB, collected from frontend

        [Required]
        public string Username { get; set; }

        [Required]
        public string Password { get; set; }

        [Required]
        public string ConfirmPassword { get; set; }
    }
}

using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
   
    public class Employee
    {
        public int id { get; set; }

        [Required]
        public string name { get; set; }

        public string role { get; set; }

        [Required]
        public string employee_Id { get; set; }

        public string email { get; set; }

        public string phone { get; set; }

        public string address { get; set; }

        public string department { get; set; }
    }
}

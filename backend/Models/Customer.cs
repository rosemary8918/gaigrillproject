using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{

    public class Customer
    {
        [Key]
        public int CustomerId { get; set; }  

        [Required]
        public string FirstName { get; set; } 

        [Required]
        public string LastName { get; set; } 

        [Required]
        public string Email { get; set; }   

        public string PhoneNumber { get; set; }  

        public string Address { get; set; }      
    }
}

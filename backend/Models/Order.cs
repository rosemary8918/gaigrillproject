using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    [Table("orders")]
    public class Order
    {
        [Key]
        public int OrderId { get; set; }  

        [Required]
        [ForeignKey("Customer")]
        public int CustomerId { get; set; } 

        [Required]
        public DateTime OrderDate { get; set; } = DateTime.Now; 

        [Required]
        [Column(TypeName = "varchar(20)")] 
        public OrderStatus Status { get; set; } = OrderStatus.Pending; 

        // Navigation property
        public Customer Customer { get; set; }
    }

    // Enum for order status
    public enum OrderStatus
    {
        Pending,
        Completed,
        Cancelled
    }
}

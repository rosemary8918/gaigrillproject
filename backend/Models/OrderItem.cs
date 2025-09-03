using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public class OrderItem
    {
        [Key]
        public int OrderItemId { get; set; }  

        [Required]
        [ForeignKey("Order")]
        public int OrderId { get; set; }     

        [Required]
        [ForeignKey("MenuItem")]
        public int ItemId { get; set; }      

        [Required]
        public int Quantity { get; set; }  

        [Required]
        [Column(TypeName = "decimal(6,2)")]
        public decimal UnitPrice { get; set; } 


        // Navigation properties
        public Order Order { get; set; }
        public MenuItem MenuItem { get; set; }
    }
}

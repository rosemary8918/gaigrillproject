using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly BackendDbContext _context;

        public OrdersController(BackendDbContext context)
        {
            _context = context;
        }

        // GET: api/Orders
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetOrders()
        {
            var orders = await _context.Orders
                .Include(o => o.Customer)
                .Select(o => new
                {
                    o.OrderId,
                    o.CustomerId,
                    CustomerName = o.Customer.FirstName + " " + o.Customer.LastName,
                    o.OrderDate,
                    Status = o.Status.ToString()
                })
                .ToListAsync();

            return Ok(orders);
        }

        // GET: api/Orders/active
        [HttpGet("active")]
        public async Task<ActionResult<IEnumerable<object>>> GetActiveOrders()
        {
            var activeOrders = await _context.Orders
                .Include(o => o.Customer)
                .Where(o => o.Status == OrderStatus.Pending)
                .Select(o => new
                {
                    o.OrderId,
                    o.CustomerId,
                    CustomerName = o.Customer.FirstName + " " + o.Customer.LastName,
                    o.OrderDate,
                    Status = o.Status.ToString()
                })
                .ToListAsync();

            return Ok(activeOrders);
        }

        // GET: api/Orders/5
        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetOrder(int id)
        {
            var order = await _context.Orders
                .Include(o => o.Customer)
                .Where(o => o.OrderId == id)
                .Select(o => new
                {
                    o.OrderId,
                    o.CustomerId,
                    CustomerName = o.Customer.FirstName + " " + o.Customer.LastName,
                    o.OrderDate,
                    Status = o.Status.ToString()
                })
                .FirstOrDefaultAsync();

            if (order == null)
                return NotFound();

            return Ok(order);
        }
// PUT: api/Orders/{id}/status
[HttpPut("{id}/status")]
public async Task<IActionResult> UpdateOrderStatus(int id, [FromBody] UpdateStatusDto dto)
{
    var order = await _context.Orders.FirstOrDefaultAsync(o => o.OrderId == id);
    if (order == null)
        return NotFound();

    // Convert incoming string to enum
    if (!Enum.TryParse<OrderStatus>(dto.Status, true, out var newStatus))
        return BadRequest("Invalid status value.");

    order.Status = newStatus;

    // Save changes to DB
    await _context.SaveChangesAsync();

    return Ok(new { message = "Order status updated successfully." });
}

public class UpdateStatusDto
{
    public string Status { get; set; }
}
    }

}

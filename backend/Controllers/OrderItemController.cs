using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderItemsController : ControllerBase
    {
        private readonly BackendDbContext _context;

        public OrderItemsController(BackendDbContext context)
        {
            _context = context;
        }

        // GET: api/OrderItems
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetOrderItems()
        {
            var orderItems = await _context.OrderItems
                .Include(oi => oi.Order)
                    .ThenInclude(o => o.Customer)
                .Include(oi => oi.MenuItem)
                .Select(oi => new
                {
                    oi.OrderItemId,
                    oi.OrderId,
                    CustomerName = oi.Order.Customer.FirstName + " " + oi.Order.Customer.LastName,
                    oi.MenuItem.ItemName,
                    oi.Quantity,
                    oi.UnitPrice,
                    Status = oi.Order.Status.ToString(),
                    oi.Order.OrderDate
                })
                .ToListAsync();

            return Ok(orderItems);
        }

        // GET: api/OrderItems/active
        [HttpGet("active")]
        public async Task<ActionResult<IEnumerable<object>>> GetActiveOrderItems()
        {
            var activeItems = await _context.OrderItems
                .Include(oi => oi.Order)
                    .ThenInclude(o => o.Customer)
                .Include(oi => oi.MenuItem)
                .Where(oi => oi.Order.Status == OrderStatus.Pending)
                .Select(oi => new
                {
                    oi.OrderItemId,
                    oi.OrderId,
                    CustomerName = oi.Order.Customer.FirstName + " " + oi.Order.Customer.LastName,
                    oi.MenuItem.ItemName,
                    oi.Quantity,
                    oi.UnitPrice,
                    Status = oi.Order.Status.ToString(),
                    oi.Order.OrderDate
                })
                .ToListAsync();

            return Ok(activeItems);
        }
    }
}

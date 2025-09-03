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
    public class MenuItemsController : ControllerBase
    {
        private readonly BackendDbContext _context;

        public MenuItemsController(BackendDbContext context)
        {
            _context = context;
        }

        // GET: api/MenuItems
        [HttpGet]
        public async Task<ActionResult<IEnumerable<MenuItem>>> GetMenuItems()
        {
            return await _context.MenuItems.ToListAsync();
        }

        // GET: api/MenuItems/search?query=...
        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<MenuItem>>> SearchMenuItems([FromQuery] string query)
        {
            if (string.IsNullOrWhiteSpace(query))
                return Ok(await _context.MenuItems.ToListAsync());

            query = query.ToLower();

            var results = await _context.MenuItems
                .Where(m =>
                    (!string.IsNullOrEmpty(m.Category) && m.Category.ToLower().StartsWith(query[0].ToString())) &&
                    (!string.IsNullOrEmpty(m.Type) && m.Type.ToLower().StartsWith(query[0].ToString()))
                )
                .ToListAsync();

            return Ok(results);
        }
    }
}

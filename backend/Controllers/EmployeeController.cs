using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

[Route("api/[controller]")]
[ApiController]
public class EmployeesController : ControllerBase
{
    private readonly BackendDbContext _context;

    public EmployeesController(BackendDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetAllEmployees()
    {
        var employees = _context.Employees.ToList();
        return Ok(employees);
    }

    [HttpGet("by-department/{dept}")]
public async Task<IActionResult> GetByDepartment(string dept)
{
    var employees = await _context.Employees
        .Where(e => e.department == dept)
        .Select(e => new { e.name }) // Only return name
        .ToListAsync();

    return Ok(employees);
}

[HttpGet("by-name/{name}")]
public async Task<IActionResult> GetByName(string name)
{
    var employee = await _context.Employees
        .Where(e => e.name == name)
        .Select(e => new { e.employee_Id }) // get just employee_Id
        .FirstOrDefaultAsync();

    if (employee == null)
        return NotFound();

    return Ok(employee);
}


}

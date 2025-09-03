using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    public class BackendDbContext : DbContext
    //dbcontext - managing the database connection and mapping C# classes to database tables.
    {
        public BackendDbContext(DbContextOptions<BackendDbContext> options) : base(options) {}

        //BackendDbContext - this is the constructor for the BackendDbContext class. Constructors have the same name as the class

        //DbContextOptions - class contains configuration options for the BackendDbContext, such as which database to use and how to connect to it.

        //base(options): This is a constructor initializer. It tells the base class (DbContext) to use the options we passed in. Basically, it passes these options up to the base DbContext constructor.

        public DbSet<User> Users { get; set; }
        //This is a collection of User entities that Entity Framework will map to a database table named Users
        //This defines an auto-implemented property, allowing EF Core to read and write data to this table.

        public DbSet<Employee> Employees { get; set; }

         public DbSet<MenuItem> MenuItems { get; set; }

         public DbSet<Customer> Customers { get; set; }

         public DbSet<Order> Orders { get; set; }

         public DbSet<OrderItem> OrderItems { get; set; }
    }
}

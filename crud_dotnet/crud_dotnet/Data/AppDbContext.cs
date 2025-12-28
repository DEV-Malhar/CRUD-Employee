using Microsoft.EntityFrameworkCore;

namespace crud_dotnet.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions <AppDbContext> options) : base(options) // Constructor to pass options to the base DbContext class
        {
        }
        public DbSet<Employee> Employees { get; set; } // DbSet representing the Employees table in the database
    }
}

using Microsoft.EntityFrameworkCore;
using myAgenta.Models; 

namespace AgendaApp.Data 
{
    // we are inherit from DbContext
    public class AppDbContext : DbContext
    {
        // 1. Constructor: It provides the settings from  Program.cs 
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // using table , AgendaTask class  is in AgentaTask table in database
        public DbSet<AgendaTask> AgendaTasks { get; set; }
    }
}
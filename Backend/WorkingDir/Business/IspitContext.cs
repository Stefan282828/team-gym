using Microsoft.EntityFrameworkCore;
using Models;
using Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace Business.Contexts
{
    public class IspitContext : IdentityDbContext<Korisnik>
    {
        public IspitContext(DbContextOptions<IspitContext> options) : base(options)
        {
        }
        public DbSet<Dan> Dani {get; set;}
        public DbSet<Plan> Planovi {get; set;}
        public DbSet<GrupaMisica> GrupeMisica { get; set; }
        public DbSet<VezbaTrening> VezbaTreninzi{ get; set; }
        public DbSet<Jelo> Jela { get; set; }
        public DbSet<Planer> Planeri { get; set; }
        public DbSet<TipJela> TipoviJela { get; set; }
        public DbSet<Vezba> Vezbe { get; set; }
        public DbSet<Korisnik> Korisnici { get; set; }
        //Ovde se konfigurise izgled baze
        override protected void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            SeedRoles(modelBuilder);
            
        }
        private static void SeedRoles(ModelBuilder builder)
        {
      
            builder.Entity<IdentityRole>().HasData
            (
                new IdentityRole(){Name = "Admin", ConcurrencyStamp="1", NormalizedName="Admin"},
                new IdentityRole(){Name = "User", ConcurrencyStamp="2", NormalizedName="User"},
                new IdentityRole(){Name = "Moderator", ConcurrencyStamp="3", NormalizedName="Moderator"}
            );
           
        }
    }
}

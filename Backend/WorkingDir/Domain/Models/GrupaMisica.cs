using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Domain;

public class GrupaMisica
{
    [Key]
    public int ID {get; set;}

    public required string Naziv {get; set;}
    [NotMapped]
    public IFormFile? GrupaMisicaSlika { get; set; }

    public int Trajanje {get; set;}

    public List<Planer>? Planeri {get; set;}

    public List<Vezba>? Vezba {get; set;}

    public List<VezbaTrening>? VezbaTrening {get; set;}

    public byte[]? SlikaData { get; set; }
    public string? SlikaPath { get; set; }
}
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Domain;

public class VezbaTrening
{   
    [Key]
    public int ID {get; set;}

    public required string Naziv {get; set;}

    public  string? Slika {get; set;}

    public  int Kalorije {get; set;}

    
    public GrupaMisica? GrupaMisica {get; set;}
}
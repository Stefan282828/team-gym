using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Domain;
using Models;

public class Planer
{
    [Key]
    public int ID {get; set;}

    [JsonIgnore]
    public Jelo? Jelo {get; set;}

    [JsonIgnore]
    public GrupaMisica? GrupaMisica {get; set;}

    public Korisnik? Korisnik {get; set;}
}
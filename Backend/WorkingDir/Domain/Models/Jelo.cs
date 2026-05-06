using System.ComponentModel.DataAnnotations;
using Domain;

public class Jelo
{
    [Key]
    public int ID {get; set;}

    public required string Naziv {get; set;}

    public  string? NacinPripreme {get; set;}

    //public int VremePripreme {get; set;}

    public  string? Slika {get; set;}

    public int Kalorije {get; set;}

    public int Masti {get; set;}

    public int Proteini {get; set;}

    public int UgljeniHidrati {get; set;}

    //public List<JeloSastojak>? JeloSatstojci {get; set;}

    public List<Planer>? Planeri {get; set;}

    public TipJela? TipJela {get; set;}
}
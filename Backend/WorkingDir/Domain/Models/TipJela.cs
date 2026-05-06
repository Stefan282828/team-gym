using System.ComponentModel.DataAnnotations;
using Domain;

public class TipJela
{
    [Key]
    public int ID {get; set;}

    public List<Jelo>? Jela {get; set;}

    public required string Naziv {get; set;}
}
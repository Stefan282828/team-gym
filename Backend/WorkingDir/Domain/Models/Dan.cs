using System.ComponentModel.DataAnnotations;
using Domain;

public class Dan
{
    [Key]
    public int ID {get; set;}

    public required string Naziv {get; set;}

    public List<Planer>? Planeri {get; set;}

    
}
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;
using Domain;

namespace Models
{
    public class Plan
    {
        [Key]
        public int Id { get; set; }
        public string? Naziv {get; set;}
        public string? Dan { get; set; }
        public GrupaMisica? GrupaMisica { get; set; }
        public List<Vezba>? Vezbe { get; set; }
        public List<Jelo>? Jela { get; set; }
        public TipJela? TipJela { get; set; }
        public int RazlikaKalorija { get; set; }



        
    }
}

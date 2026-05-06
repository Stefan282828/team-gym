using System;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Hosting;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.Tasks;
using Business.Contexts;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Hosting.Internal;
using Models;
namespace WebTemplate.Controllers;
    [ApiController]
    [Route("[controller]")]
    public class PlanerController : ControllerBase
    {
    public IspitContext Context { get; set; }
    public JsonSerializerOptions JsonSerializerOptions { get; }



    public PlanerController(IspitContext context)
{
    Context = context;
    JsonSerializerOptions = new JsonSerializerOptions
    {
        ReferenceHandler = ReferenceHandler.Preserve,
        MaxDepth = 32
    };
}

       [HttpGet("PreuzmiVezbe")]
        public async Task<ActionResult> Vezbe()
        {
            try{
                var vezbe = await Context.Vezbe!
                .Select(v => v.Naziv).ToArrayAsync();
                return Ok(vezbe);
            }
            catch(Exception e)
            {
                return BadRequest(e.Message);
            }
        }
        

    [HttpGet("PreuzmiJela")]
    public async Task<ActionResult> Jela()
    {
            try{
                var jela = await Context.Jela!
                .Select(j => j.Naziv).ToArrayAsync();
                return Ok(jela);
            }
            catch(Exception e)
            {
                return BadRequest(e.Message);
            }
    }


    [HttpGet("PreuzmiTipJela")]
    public async Task<ActionResult> TipJela()
    {
            try{
                var tipjela = await Context.TipoviJela!
                .Select(j => j.Naziv).ToArrayAsync();
                return Ok(tipjela);
            }
            catch(Exception e)
            {
                return BadRequest(e.Message);
            }
    }

    [HttpGet("PreuzmiGrupeMisica")]
    public async Task<ActionResult> Trening()
    {
            try{
                var tr = await Context.GrupeMisica!
                .Select(v => v.Naziv).ToArrayAsync();
                return Ok(tr);
            }
            catch(Exception e)
            {
                return BadRequest(e.Message);
            }
    }

        [HttpGet("IzracunajRazlikuKalorija")]
        public async Task<ActionResult> IzracunajRazlikuKalorija(string nazivVezbe, string nazivJela)
        {
            try
            {
                Vezba vezba = await Context.Vezbe.FirstOrDefaultAsync(v => v.Naziv == nazivVezbe);
                Jelo jelo = await Context.Jela.FirstOrDefaultAsync(j => j.Naziv == nazivJela);

                if (vezba != null && jelo != null)
                {
                    int razlika = vezba.Kalorije - jelo.Kalorije;
                    return Ok(razlika);
                }

                return NotFound("Vezba ili jelo sa datim nazivom nije pronađeno.");
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }


// [HttpGet("vezbe-za-grupu-misica/{nazivGrupeMisica}")]
// public IActionResult GetVezbeZaGrupuMisica(string nazivGrupeMisica)
// {
//     try
//     {
//         var grupaMisica = Context.GrupeMisica
//             .Include(g => g.VezbaTrening)
//             .ThenInclude(vt => vt.Vezba)
//             .SingleOrDefault(g => g.Naziv == nazivGrupeMisica);

//         if (grupaMisica == null)
//         {
//             return NotFound();
//         }

//         var vezbe = grupaMisica.VezbaTrening
//             .Select(vt => vt.Vezba)
//             .ToList();

//         return Ok(vezbe);
//     }
//     catch (Exception ex)
//     {
//         // Handle exception
//         return StatusCode(500, "Internal server error");
//     }
// }


//[Authorize(Roles ="Moderator")]
[HttpPost("PlanerZaTrenera")]
public async Task<IActionResult> CreateTrainingPlanner([FromForm] string naziv, [FromForm] string dan, [FromForm] string grupaMisicaNaziv, [FromForm] string jela, [FromForm] string vezbe, [FromForm] string nazivTipaJela, [FromForm] int kalorijeJela, [FromForm] int kalorijeVezbe)
{
    var tipJela = await Context.TipoviJela.FirstOrDefaultAsync(t => t.Naziv == nazivTipaJela);
    if (tipJela == null)
    {
        tipJela = new TipJela
        {
            Naziv = nazivTipaJela
        };
        Context.TipoviJela.Add(tipJela);
    }

    var grupaMisica = await Context.GrupeMisica.FirstOrDefaultAsync(g => g.Naziv == grupaMisicaNaziv);
    if (grupaMisica == null)
    {
        grupaMisica = new GrupaMisica
        {
            Naziv = grupaMisicaNaziv
        };
        Context.GrupeMisica.Add(grupaMisica);
    }

    var naziviJela = jela.Split(',');
    var brojJela = naziviJela.Length;
    var kalorijePoJelu = kalorijeJela / brojJela;

    List<Jelo> listaJela = new List<Jelo>();
    foreach (var nazivJela in naziviJela)
    {
        var jeloItem = new Jelo
        {
            Naziv = nazivJela,
            Kalorije = kalorijePoJelu
        };
        listaJela.Add(jeloItem);
    }

    List<Vezba> listaVezbi = new List<Vezba>();
    var brojVezbi = vezbe.Split(',').Length;
    var kalorijePoVezbi = kalorijeVezbe / brojVezbi;

    foreach (var nazivVezbe in vezbe.Split(','))
    {
        var vezbaItem = new Vezba
        {
            Naziv = nazivVezbe,
            Kalorije = kalorijePoVezbi
        };
        listaVezbi.Add(vezbaItem);
    }

    var plan = new Plan
    {
        Naziv = naziv,
        Dan = dan,
        GrupaMisica = grupaMisica,
        Jela = listaJela,
        Vezbe = listaVezbi,
        TipJela = tipJela
    };

    // Izračunaj razliku kalorija
    var razlikaKalorija = kalorijeVezbe - kalorijeJela;
    plan.RazlikaKalorija = razlikaKalorija;

    Context.Planovi.Add(plan);
    await Context.SaveChangesAsync();

    string response = $"Naziv: {naziv}, Dan: {dan}, Grupa misica: {grupaMisicaNaziv}, Jela: {jela}, Vezbe: {vezbe}, Tip jela: {nazivTipaJela}";

    return Ok(new { message = response });
}


// [HttpGet("VratiPlanove")]
// public IActionResult GetPlanovi(string naziv)
// {
//     try
//     {
//     var planovi = Context.Planovi
//     .Where(p => p.Naziv == naziv)
//     .Select(p => new 
//     {
//         p.Id,
//         p.Naziv,
//         p.Dan,
//         GrupaMisicaNaziv = p.GrupaMisica.Naziv,
//         TipJelaNaziv = p.TipJela.Naziv,
//         Vezbe = p.Vezbe.Count() > 0 ? p.Vezbe.Select(v => new { v.Naziv, v.Kalorije }).ToList() : null,
//         Jela = p.Jela.Select(j => new { j.Naziv, j.Kalorije }),
//         p.RazlikaKalorija
//     })
//     .ToList();





            
//         return Ok(planovi);
//     }
//     catch (Exception ex)
//     {
//         return StatusCode(500, "Internal server error");
//     }
// }

[HttpGet("VratiPlanove")]
public IActionResult GetPlanovi(string naziv)
{
    try
    {
        var planovi = Context.Planovi
            .Where(p => p.Naziv == naziv)
            .Select(p => new
            {
                p.Id,
                p.Naziv,
                p.Dan,
                GrupaMisicaNaziv = p.GrupaMisica.Naziv,
                TipJelaNaziv = p.TipJela.Naziv,
                 Jela = p.Jela != null && p.Jela.Any() ? p.Jela.Select(j => new { j.Naziv }).ToList() : null,
                 Vezbe = p.Vezbe != null && p.Vezbe.Any() ? p.Vezbe.Select(v => new { v.Naziv }).ToList() : null,
                
                p.RazlikaKalorija
            })
            .ToList();

        return Ok(planovi);
    }
    catch (Exception ex)
    {
        return StatusCode(500, "Internal server error");
    }
}






}

















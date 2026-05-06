using Microsoft.AspNetCore.Mvc;
using Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using UserManagementService;
using MimeKit;
using MailKit.Net.Smtp;
using System.Net;
using Business.Contexts;
using System.ComponentModel.DataAnnotations;
using static System.Runtime.InteropServices.JavaScript.JSType;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authentication;
namespace Backend.Controllers;
using Microsoft.AspNetCore.Mvc;
//using Contracts;
[ApiController]
[Route("[controller]")]
public class TrainerController:ControllerBase
{
    private readonly UserManager<Korisnik> _userManager;
    private readonly RoleManager<IdentityRole> _roleManager;
    private readonly IEmailService _emailService;
    private readonly IConfiguration _configuration;
    private readonly  IspitContext _context ;
    private readonly SignInManager<Korisnik> _signInManager;
//private readonly IStripeAppService _stripeService;
    public TrainerController(UserManager<Korisnik> userManager,RoleManager<IdentityRole> roleManager
    ,IConfiguration configuration,IEmailService emailService,IspitContext context, SignInManager<Korisnik> signInManager)
    {
        _userManager=userManager;
        _roleManager=roleManager;
        _configuration=configuration;
       _emailService=emailService;
       _context=context;
       _signInManager=signInManager;
       //_stripeService=stripeService;
       
    }

[Authorize(Roles = "Trainer")]
[Route("GetKorisnik")]
[HttpGet]
    public async Task<IActionResult> GetKorisnikByUserName(string userName)
    {
    var korisnik = await _userManager.FindByNameAsync(userName);
    
    if (korisnik != null)
    {
        var userRoles = await _userManager.GetRolesAsync(korisnik);
        
        if (!userRoles.Contains("User"))
        {
            return BadRequest("Ne možete dobiti korisnika sa ovom ulogom.");
        }
        
        RegisterModel model = new RegisterModel()
        {
            Ime = korisnik.Ime,
            Prezime = korisnik.Prezime,
            UserName = korisnik.UserName,
            Adresa = korisnik.Adresa,
            Telefon = korisnik.Telefon,
            Uplata = korisnik.Uplata,
            Email = korisnik.Email,
            Id = korisnik.Id
        };
        
        return Ok(model);
    }
    else
    {
        return BadRequest("Ne postoji korisnik sa tim korisničkim imenom.");
    }
    }

//Ubacivanje korisnika u listu korisnika koju sadrzi trener
[Authorize(Roles = "User")]
[HttpPost("PrijaviSeKodTrenera")]
public async Task<IActionResult> PrijaviSeKodTrenera(string imeTrenera)
{
    var trener = await _userManager.FindByNameAsync(imeTrenera);

    if (trener == null)
    {
        return NotFound("Trener nije pronađen.");
    }

    if (!_userManager.IsInRoleAsync(trener, "Trainer").Result)
    {
        return BadRequest("Navedeni korisnik nije trener.");
    }

    var korisnikId = _userManager.GetUserId(User);

    // Proverite da li već postoji veza između trenera i korisnika
    var prijava = await _context.UserRoles.FirstOrDefaultAsync(ur => ur.RoleId == "Trainer" && ur.UserId == trener.Id && ur.UserId == korisnikId);

    if (prijava != null)
    {
        return BadRequest("Korisnik je već prijavljen kod ovog trenera.");
    }

    // Kreirajte novu vezu između trenera i korisnika
    var novaPrijava = new IdentityUserRole<string>
    {
        RoleId = "Trainer",
        UserId = trener.Id
    };

    _context.UserRoles.Add(novaPrijava);
    await _context.SaveChangesAsync();

    return Ok("Korisnik je uspešno prijavljen kod trenera.");
}






//Brisanje korisnika iz trenerove liste korisnika 
// [Authorize(Roles = "Trainer")]
// [Route("DeleteKorisnik/{korisnikId}")]
// [HttpDelete]
//     public IActionResult DeleteKorisnik(string korisnikId)
//     {
//     var trenerId = User.FindFirstValue(ClaimTypes.NameIdentifier);

//     var prijava = _context.PrijaveNaTrenere.FirstOrDefault(p => p.TrenerId == trenerId && p.KorisnikId == korisnikId);

//     if (prijava == null)
//     {
//         return NotFound("Korisnik nije prijavljen kod trenutnog trenera.");
//     }

//     _context.PrijaveNaTrenere.Remove(prijava);
//     _context.SaveChanges();

//     return Ok("Korisnik je uspešno obrisan iz liste prijava kod trenera.");
//     }


}


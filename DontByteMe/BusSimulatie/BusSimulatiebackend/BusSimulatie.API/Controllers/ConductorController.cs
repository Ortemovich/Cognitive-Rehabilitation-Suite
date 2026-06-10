using Microsoft.AspNetCore.Mvc;

namespace BusSimulatie.API.Controllers
{
    public record ReisRoute(string Bestemming, decimal Prijs, string Beschrijving);
    public record BetalingsVerzoek(string Bestemming, decimal Bedrag);

    [ApiController]
    [Route("api/conducteur")]
    public class ConducteurController : ControllerBase
    {
        private readonly List<ReisRoute> _routes = new()
        {
            new("Amsterdam Centraal", 5, "Een rit naar het hart van de stad."),
            new("Utrecht Centraal", 8, "Reis naar het centrale knooppunt."),
            new("Kasteel de Haar", 12, "Een lange reis naar de historische ruïnes.")
        };

        [HttpGet("start")]
        public IActionResult GetGreeting() =>
            Ok(new
            {
                message = "Goedendag! Kaartjes alstublieft. Waar gaat de reis naartoe?",
                routes = _routes
            });

        [HttpPost("betaal")]
        public IActionResult ProcessPayment([FromBody] BetalingsVerzoek verzoek)
        {
            var route = _routes.FirstOrDefault(r => r.Bestemming == verzoek.Bestemming);

            if (route == null)
                return BadRequest(new { message = "Deze bestemming bestaat niet." });

            if (verzoek.Bedrag >= route.Prijs)
                return Ok(new
                {
                    success = true,
                    message = "Dank u wel. Een goede reis gewenst! U kunt instappen."
                });

            return Ok(new
            {
                success = false,
                message = "Dat is niet genoeg. U moet meer munten betalen."
            });
        }
    }
}
using Boodschappen.API.Contracts.PlayerContracts;
using Boodschappen.Domain.Services.Services;
using Boodschappen.Persistence.Exceptions;
using Microsoft.AspNetCore.Mvc;

namespace Boodschappen.API.Controllers
{
    [Route("Player")]
    [ApiController]
    public class PlayerController (IPlayerService service) : ControllerBase
    {
        

        [HttpGet("{id}")]
        public IActionResult GetPlayer([FromRoute] int id)
        {
            try
            {
                return Ok(service.GetPlayer(id));
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var players = service.GetAllPlayers();
            return Ok(players);
        }

        [HttpPost]
        public IActionResult Create(PlayerRequestContract request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var created = service.CreatePlayer(request);

            return CreatedAtAction(
                nameof(GetPlayer),
                new { id = created.Id },
                created
            );
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            try
            {
                service.DeletePlayer(id);
                return NoContent();
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (PlayerNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }

     
        [HttpPost("login")]
        public IActionResult Login([FromBody] PlayerRequestContract request)
        {
            var player = service.GetAllPlayers()
                .FirstOrDefault(p => p.Name.ToLower() == request.Name.ToLower());

            if (player == null)
            {
                player = service.CreatePlayer(request);
            }
            
            if (player.Name.ToLower() == "admin" || player.Name.ToLower() == "jouwnaam")
            {
                player.IsAdmin = true;
            }

            return Ok(player);
        }
    }
}
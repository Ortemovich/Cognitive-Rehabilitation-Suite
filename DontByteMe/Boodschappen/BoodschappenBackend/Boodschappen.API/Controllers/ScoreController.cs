using Boodschappen.API.Contracts.ScoreContracts;
using Boodschappen.Domain.Services.Services;
using Boodschappen.Persistence.entities.Context;
using Boodschappen.Persistence.entities.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Boodschappen.API.Controllers;

[ApiController]
[Route("score")]
public class ScoreController(IScoreService scoreService) : ControllerBase
{
    [HttpPost("save")]
    public async Task<IActionResult> SaveScore([FromBody] ScoreRequestContract request)
    {
        try
        {
            var result = await scoreService.SubmitScore(request);
            return Ok(new { message = "Score succesvol opgeslagen!", scoreId = result.ScoreId });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ScoreResponseContract>>> GetScores(int playerId)
    {

        try
        {
            var scores = await scoreService.GetScoresByPlayerIdAsync(playerId);
            return Ok(scores);

        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}
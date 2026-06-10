using Boodschappen.Persistence.entities.Context;
using Boodschappen.Persistence.entities.Entities;
using Microsoft.EntityFrameworkCore;

namespace Boodschappen.Persistence.Repositories;


public interface IScoreRepository
{
    Task<Score> SaveScore(Score score);
    Task<IEnumerable<Score>> GetScoresByPlayerId(int playerId); 
}

public class ScoreRepository  (MyDbContext dbContext):IScoreRepository
{
    public async Task<Score> SaveScore(Score score)
    {
        dbContext.Scores.Add(score);
        await dbContext.SaveChangesAsync();
        return score;
    }
    
    public async Task<IEnumerable<Score>> GetScoresByPlayerId(int playerId)
    {
        return await dbContext.Scores
            .Where(s => s.PlayerId == playerId)
            .OrderByDescending(s => s.PlayDate) 
            .ToListAsync();
    }
}
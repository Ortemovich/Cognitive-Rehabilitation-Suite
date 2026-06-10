using Boodschappen.API.Contracts.ScoreContracts;
using Boodschappen.Persistence.Mapping;
using Boodschappen.Persistence.Repositories;

namespace Boodschappen.Domain.Services.Services;

public interface IScoreService
{
    Task<ScoreResponseContract> SubmitScore(ScoreRequestContract request);
    Task<IEnumerable<ScoreResponseContract>> GetScoresByPlayerIdAsync(int playerId);
}

public class ScoreService(IScoreRepository repo) : IScoreService
{
    public async Task<ScoreResponseContract> SubmitScore(ScoreRequestContract request)
    {
        var entity = request.ToEntity();
        
        entity.PlayDate = DateTime.Now;
        
        var savedEntity = await repo.SaveScore(entity);
        
        return savedEntity.ToContract();
    }
    public async Task<IEnumerable<ScoreResponseContract>> GetScoresByPlayerIdAsync(int playerId)
    {
        var scores = await repo.GetScoresByPlayerId(playerId);
        return scores.Select(s => s.ToContract()).ToList();
    }
    
}
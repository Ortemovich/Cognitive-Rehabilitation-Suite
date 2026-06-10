using Boodschappen.Persistence.entities.Context;
using Boodschappen.Persistence.entities.Entities;
using Boodschappen.Persistence.Exceptions;

namespace Boodschappen.Persistence.Repositories;

public interface IPlayerRepository
{
    void Delete(int id);
    Player? GetPlayer(int id);
    Player CreatePlayer(Player player);
    IEnumerable<Player> GetAllPlayers();

}

public class PlayerRepository(MyDbContext dbContext) : IPlayerRepository
{
    public Player CreatePlayer(Player player)
    {
        dbContext.Players.Add(player);
        dbContext.SaveChanges();
        return player;
    }

    public void Delete(int id)
    {
        var existing = dbContext.Players.Find(id) ?? throw new PlayerNotFoundException("Not found");
        
        var playerScores = dbContext.Scores.Where(s => s.PlayerId == id);
        dbContext.Scores.RemoveRange(playerScores);
        dbContext.Players.Remove(existing);
        dbContext.SaveChanges();
    }

    public IEnumerable<Player> GetAllPlayers()
    {
        return dbContext.Players;
    }

    public Player? GetPlayer(int id)
    {
        return dbContext.Players.Find(id);
    }


}
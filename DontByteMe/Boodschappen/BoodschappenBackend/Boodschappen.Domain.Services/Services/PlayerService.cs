using System;
using Boodschappen.API.Contracts.PlayerContracts;
using Boodschappen.Persistence.entities.Entities;
using Boodschappen.Persistence.Exceptions;
using Boodschappen.Persistence.Mapping;
using Boodschappen.Persistence.Repositories;

namespace Boodschappen.Domain.Services.Services;

public interface IPlayerService
{
    PlayerResponseContract? GetPlayer(int id);
    IEnumerable<PlayerResponseContract> GetAllPlayers();
    PlayerResponseContract CreatePlayer(PlayerRequestContract player);
    void DeletePlayer(int id);
}

public class PlayerService(IPlayerRepository repo) : IPlayerService
{
    public PlayerResponseContract CreatePlayer(PlayerRequestContract player)
    {
        var playerEntity = player.ToEntity();
        var created = repo.CreatePlayer(playerEntity);
        return created.ToContract();
    }

    public void DeletePlayer(int id)
    {
        if(id <= 0) throw new ArgumentException("Geen geldige id");
        repo.Delete(id);
    }

    public IEnumerable<PlayerResponseContract> GetAllPlayers()
    {
        return repo.GetAllPlayers().Select(p => new PlayerResponseContract
        {
            Id = p.PlayerId,
            Name = p.Name
        });
    }

    public PlayerResponseContract? GetPlayer(int id)
    {
        if (id <= 0) throw new ArgumentException("Geen geldige id");
        return repo.GetPlayer(id).ToContract();
    }
    
    
    
    
}



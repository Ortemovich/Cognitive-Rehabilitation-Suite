using System;
using Boodschappen.API.Contracts.PlayerContracts;
using Boodschappen.Persistence.entities.Entities;

namespace Boodschappen.Persistence.Mapping;

public static class PlayerMapping
{
    public static PlayerResponseContract ToContract(this Player player)
    {
        return new PlayerResponseContract
        {
            Id = player.PlayerId,
            Name = player.Name
        };
    }
    public static Player ToEntity(this PlayerRequestContract player)
    {
        return new Player
        {
          Name = player.Name  
        };
    }
}

using System;

namespace Boodschappen.API.Contracts.PlayerContracts;

public class PlayerResponseContract
{
    public int Id { get; set; }
    public string Name { get; set; }
    public bool IsAdmin { get; set; }
}

using System;
using Boodschappen.Persistence.entities.Model;

namespace Boodschappen.Domain.Services.Interfaces;

public interface IShoppingService
{
    public SchoppingList GenerateRandomList(int itemCount);
}

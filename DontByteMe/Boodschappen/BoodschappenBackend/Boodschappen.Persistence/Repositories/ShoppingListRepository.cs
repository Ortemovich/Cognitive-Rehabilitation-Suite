using Boodschappen.Persistence.entities.Context;
using Boodschappen.Persistence.entities.Entities;

namespace Boodschappen.Persistence.Repositories;

public interface IShoppingListRepository
{
    ShoppingList Create(ShoppingList list);
}

public class ShoppingListRepository(MyDbContext dbContext) : IShoppingListRepository
{
    public ShoppingList Create(ShoppingList list)
    {
        dbContext.ShoppingLists.Add(list);
        dbContext.SaveChanges();
        return list;
    }
}
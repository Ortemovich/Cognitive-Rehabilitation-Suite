using System;
using System.Collections.Generic;

namespace Boodschappen.API.Persistence.entities.Entities;

public partial class ShoppingList
{
    public int ListId { get; set; }

    public int? PlayerId { get; set; }

    public virtual Player? Player { get; set; }

    public virtual ICollection<ShoppingListProduct> ShoppingListProducts { get; set; } = new List<ShoppingListProduct>();
}

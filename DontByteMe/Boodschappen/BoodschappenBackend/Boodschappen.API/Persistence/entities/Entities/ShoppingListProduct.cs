using System;
using System.Collections.Generic;

namespace Boodschappen.API.Persistence.entities.Entities;

public partial class ShoppingListProduct
{
    public int ListId { get; set; }

    public int ProductId { get; set; }

    public int? Quantity { get; set; }

    public virtual ShoppingList List { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}

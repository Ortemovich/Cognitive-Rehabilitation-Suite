using System;
using System.Collections.Generic;

namespace Boodschappen.API.Persistence.entities.Entities;

public partial class CartProduct
{
    public int CartId { get; set; }

    public int ProductId { get; set; }

    public int? Quantity { get; set; }

    public virtual ShoppingCart Cart { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}

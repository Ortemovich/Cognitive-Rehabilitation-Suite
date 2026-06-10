using System;
using System.Collections.Generic;

namespace Boodschappen.API.Persistence.entities.Entities;

public partial class ShoppingCart
{
    public int CartId { get; set; }

    public int? PlayerId { get; set; }

    public int? TotalPrice { get; set; }

    public virtual ICollection<CartProduct> CartProducts { get; set; } = new List<CartProduct>();

    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();

    public virtual Player? Player { get; set; }
}

using System;
using System.Collections.Generic;

namespace Boodschappen.Persistence.entities.Entities;

public partial class Player
{
    public int PlayerId { get; set; }

    public string? Name { get; set; }

    public virtual ICollection<Score> Scores { get; set; } = new List<Score>();

    public virtual ICollection<ShoppingCart> ShoppingCarts { get; set; } = new List<ShoppingCart>();

    public virtual ICollection<ShoppingList> ShoppingLists { get; set; } = new List<ShoppingList>();
}

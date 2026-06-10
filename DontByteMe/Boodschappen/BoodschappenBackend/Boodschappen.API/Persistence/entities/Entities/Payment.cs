using System;
using System.Collections.Generic;

namespace Boodschappen.API.Persistence.entities.Entities;

public partial class Payment
{
    public int PaymentId { get; set; }

    public int? CartId { get; set; }

    public virtual ShoppingCart? Cart { get; set; }
}

using System;
using System.Collections.Generic;

namespace Boodschappen.Persistence.entities.Entities;

public partial class Score
{
    public int ScoreId { get; set; }

    public int PlayerId { get; set; }

    public int? IncorrectCheckoutAttempts { get; set; }

    public int? CheckListAmount { get; set; }

    public int? IncorrectPaymentAttempts { get; set; }

    public int? DurationInSeconds { get; set; }

    public string? Difficulty { get; set; }

    public DateTime? PlayDate { get; set; }

    public virtual Player? Player { get; set; } = null!;
}

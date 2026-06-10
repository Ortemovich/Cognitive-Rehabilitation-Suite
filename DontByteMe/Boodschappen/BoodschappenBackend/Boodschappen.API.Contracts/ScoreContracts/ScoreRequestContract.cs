namespace Boodschappen.API.Contracts.ScoreContracts;

public class ScoreRequestContract
{
    public int PlayerId { get; set; }
    public int? IncorrectCheckoutAttempts { get; set; }
    public int? CheckListAmount { get; set; }
    public int? IncorrectPaymentAttempts { get; set; }
    public int? DurationInSeconds { get; set; }
    public string? Difficulty { get; set; }
}
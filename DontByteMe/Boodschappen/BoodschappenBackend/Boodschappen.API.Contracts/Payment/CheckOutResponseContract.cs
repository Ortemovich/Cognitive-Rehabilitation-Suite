namespace Boodschappen.API.Contracts.Payment;

public class CheckOutResponseContract
{
    public decimal TotaalPrijs { get; set; }

    public List<decimal> Wallet { get; set; } = new List<decimal>();
}
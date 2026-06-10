namespace Boodschappen.Persistence.entities.Model;

public class SchoppingCart
{
    public int Id { get; set; }
    public int Player_id { get; set; }
    public decimal TotalPrice { get; set; }
}
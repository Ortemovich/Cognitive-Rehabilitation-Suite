namespace Boodschappen.Persistence.entities.Model;

public class SchoppingList
{
    public int Id { get; set; }
    public List<ProductModel> Products { get; set; } = [];
}
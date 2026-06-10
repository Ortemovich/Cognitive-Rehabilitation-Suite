using System.ComponentModel.DataAnnotations;
using Boodschappen.API.Contracts.ProductContracts;

namespace Boodschappen.API.Contracts.ShoppingListProductContracts; 

public class ShoppingListProductResponseContract
{
    public required int Quantity { get; set; }
    
    public required ProductResponseContract Product { get; set; }
}
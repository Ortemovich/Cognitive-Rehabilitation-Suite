using Microsoft.AspNetCore.Mvc;
using Boodschappen.Domain.Services.Services;
using Boodschappen.API.Contracts.ShoppingListProductContracts;

namespace Boodschappen.API.Controllers;

[Route("shoppinglist")]
[ApiController]

public class ShoppingListController : ControllerBase
{
    private readonly IShoppingListService _shoppingListService;
    
    public ShoppingListController(IShoppingListService shoppingListService)
    {
        _shoppingListService = shoppingListService;
    }

    [HttpGet("generate/{count}/{quantity}")]
    [ProducesResponseType(typeof(ICollection<ShoppingListProductResponseContract>), 200)]
    public IActionResult Generate(int count, int quantity)
    {
        var listItems = _shoppingListService.GenerateShoppingListItems(count,quantity);
        
        return Ok(listItems);
    }
    
    
}
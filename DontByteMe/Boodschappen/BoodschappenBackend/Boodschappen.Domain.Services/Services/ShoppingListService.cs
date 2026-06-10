using System;
using System.Collections.Generic;
using System.Linq;
using Boodschappen.API.Contracts.ShoppingListProductContracts;
using Boodschappen.Persistence.Mapping;

namespace Boodschappen.Domain.Services.Services;

public interface IShoppingListService
{
    public IEnumerable<ShoppingListProductResponseContract> GenerateShoppingListItems(int aantal,int maxQuantity);
    
}

public class ShoppingListService : IShoppingListService
{
    private readonly IProductService _productService;
    private readonly MappingService _mapping;

    public ShoppingListService(IProductService productService, MappingService mapping)
    {
        _productService = productService;
        _mapping = mapping;
    }

    public IEnumerable<ShoppingListProductResponseContract> GenerateShoppingListItems(int aantal, int maxQuantity)
    {
        var products = _productService.GetRandomProducts(aantal);

        var rnd = new Random(); 

        return products.Select(productModel => new ShoppingListProductResponseContract()
        {
            Quantity = rnd.Next(1, maxQuantity + 1),

            Product = _mapping.ToProductResponseContract(productModel)
        }).ToList();
    }
}
using System;
using Boodschappen.API.Contracts.ProductContracts;
using Boodschappen.API.Contracts.ShoppingListProductContracts;
using Boodschappen.Persistence.entities.Model;
using Boodschappen.Persistence.Mapping;
using Boodschappen.Persistence.Repositories;
using Boodschappen.Persistence.Repositories;

namespace Boodschappen.Domain.Services.Services;

public interface IProductService
{
    List<ProductModel> GetRandomProducts(int aantal);
    ProductModel CreateProduct(ProductModel product);
    public IEnumerable<ProductResponseContract> GetAll();

}

public class ProductService(IProductRepository productRepo, MappingService mapping) : IProductService
{
    public ProductModel CreateProduct(ProductModel product)
    {
        var productEntity = mapping.ToEntity(product);

        var created = productRepo.CreateCustomer(productEntity);
        return mapping.ToProductModel(created);
    }

    public List<ProductModel> GetRandomProducts(int aantal)
    {
        var products = productRepo.GetAllProducts().Select(c => mapping.ToProductModel(c)).ToList();
        var rnd = new Random();
        return products.OrderBy(c => rnd.Next()).Take(aantal).ToList();
    }

    public IEnumerable<ProductResponseContract> GetAll()
    {
        return productRepo.GetAllProducts().Select(c => mapping.EntityToContract(c));
    }

   
}
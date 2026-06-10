using System;
using Boodschappen.Persistence.entities.Context;
using Boodschappen.Persistence.entities.Entities;
using Microsoft.EntityFrameworkCore;

namespace Boodschappen.Persistence.Repositories;

public interface IProductRepository
{
    Product CreateCustomer(Product product);
    IEnumerable<Product> GetAllProducts();
    Product CreateProduct(Product product);
    public IEnumerable<Product> GetSelectedProducts(List<int> productsIds);
}

public class ProductRepository(MyDbContext dbContext) : IProductRepository
{

    public IEnumerable<Product> GetSelectedProducts(List<int> productsIds)
    {
        return dbContext.Products.Where(p => productsIds.Contains(p.ProductId)).ToList();
    }
    public Product CreateCustomer(Product product)
    {
        dbContext.Products.Add(product);
        dbContext.SaveChanges();
        return product;
    }

    public Product CreateProduct(Product product)
    {
        dbContext.Products.Add(product);
        dbContext.SaveChanges();
        return product;
    }

    public IEnumerable<Product> GetAllProducts()
    {
        return dbContext.Products
            .Include(p => p.Category)
            .ToList();
    }
}
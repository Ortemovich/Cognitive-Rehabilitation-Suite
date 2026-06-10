using System;
using System.Data.Common;
using Boodschappen.API.Contracts.CategoryContracts;
using Boodschappen.API.Contracts.ProductContracts;
using Boodschappen.Persistence.entities.Entities;
using Boodschappen.Persistence.entities.Model;

namespace Boodschappen.Persistence.Mapping;

public class MappingService
{
    public Product ToEntity(ProductModel productModel)
    {
        return new Product
        {
            ProductId = productModel.Id,
            Name = productModel.ProductName,
            Price = (int)productModel.Price,
            CategoryId = productModel.Category.Id
        };
    }

    public ProductModel ToProductModel(Product p)
    {
        return new ProductModel
        {
            Id = p.ProductId,
            ProductName = p.Name,
            Price = (decimal)p.Price,
            Category = new CategoryModel
            {
                Id = (int)p.CategoryId,
                Name = p.Category.Name
            }
        };
    }

    public ProductResponseContract EntityToContract(Product p)
    {
        return new ProductResponseContract
        {
          Id = p.ProductId,
          ProductName = p.Name,
          Price = (int)p.Price,
          Category = new CategoryResponseContract
          {
           Id = (int)p.CategoryId,
           Name = p.Category.Name   
          }
        };
    }
    
    
    
    public CategoryResponseContract ToCategoryResponseContract(CategoryModel model)
    {
        return new CategoryResponseContract
        {
            Id = model.Id,
            Name = model.Name, 
            
        };
    }

    public ProductResponseContract ToProductResponseContract(ProductModel model)
    {
        return new ProductResponseContract
        {
            Id = model.Id,
            ProductName = model.ProductName, 
            Price = model.Price,
            Category = model.Category != null 
                ? ToCategoryResponseContract(model.Category) 
                : null
        };
    }
}

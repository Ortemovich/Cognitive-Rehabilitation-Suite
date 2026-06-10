using System;
using System.ComponentModel.DataAnnotations;
using Boodschappen.API.Contracts.CategoryContracts;

namespace Boodschappen.API.Contracts.ProductContracts;

public class ProductResponseContract
{
    public int Id { get; set; }
    [MaxLength(30)]
    public required string ProductName { get; set; }
    public required decimal Price { get; set; }
    public CategoryResponseContract? Category { get; set; }
}

using System;
using System.ComponentModel.DataAnnotations;
using System.Diagnostics.CodeAnalysis;
using Boodschappen.API.Contracts.CategoryContracts;

namespace Boodschappen.API.Contracts.ProductContracts;

public class ProductRequestContract
{
    [MaxLength(30)]
    public required string ProductName {get; set; }
    public required decimal Price {get; set;}
    public int? CategoryId {get; set;}

}

using System;
using System.ComponentModel.DataAnnotations;

namespace Boodschappen.API.Contracts.CategoryContracts;

public class CategoryResponseContract
{
    public int Id { get; set; }
    [MaxLength(30)]
    public string Name { get; set; }
}

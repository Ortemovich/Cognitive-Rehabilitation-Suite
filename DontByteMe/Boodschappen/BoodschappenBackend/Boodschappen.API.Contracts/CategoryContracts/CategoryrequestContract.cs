using System;
using System.ComponentModel.DataAnnotations;

namespace Boodschappen.API.Contracts.CategoryContracts;

public class CategoryrequestContract
{
    [MaxLength(30)]
    public string Name {get; set;}
}

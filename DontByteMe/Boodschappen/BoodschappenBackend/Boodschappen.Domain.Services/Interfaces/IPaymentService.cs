using System;
using Boodschappen.API.Contracts.ProductContracts;
using Boodschappen.API.Contracts.ShoppingListProductContracts;

namespace Boodschappen.Domain.Services.Interfaces;

public interface IPaymentService
{
    decimal GetFullPrice(List<ProductIdRequestContract> products);
    List<decimal> GenerateChallengingWallet(decimal totalPrice);


}

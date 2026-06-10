using System;
using Boodschappen.API.Contracts.ProductContracts;
using Boodschappen.API.Contracts.ShoppingListProductContracts;
using Boodschappen.Domain.Services.Interfaces;
using Boodschappen.Persistence.Repositories;

namespace Boodschappen.Domain.Services.Services;

public class PaymentService(IProductRepository repo) : IPaymentService
{
    public decimal GetFullPrice(List<ProductIdRequestContract> products)
    {
        if (products == null || !products.Any())
            return 0;

        var productIds = products.Select(i => i.Id).ToList();

        var SelectedProducts = repo.GetSelectedProducts(productIds);
        decimal total = (decimal)SelectedProducts.Sum(p => p.Price);
        return total;
    }
    
    public List<decimal> GenerateChallengingWallet(decimal totalPrice)
    {
        // alle geldeenheden
        decimal[] allUnits = { 50m, 20m, 10m, 5m, 2m, 1m, 0.50m };
        
        // alleen geldstukken die kleiner zijn dan totaalprijs
        var allowedUnits = allUnits.Where(u => u < totalPrice).ToList();

        // Veiligheidscheck: als alles gefilterd is (bijv. bij heel laag bedrag), 
        // voeg dan de kleinste munt toe om errors te voorkomen.
        if (!allowedUnits.Count.Equals(0)) 
        {
            allowedUnits.Add(0.50m);
        }

        List<decimal> wallet = new List<decimal>();
        decimal walletSum = 0;
        Random random = new Random();

        //portemonee vullen tot we totaalprijs hebben
        while (walletSum < (totalPrice + 5m))
        {
            decimal unit = allowedUnits[random.Next(allowedUnits.Count)];
            wallet.Add(unit);
            walletSum += unit;
        }

        // lijst schudden
        return wallet.OrderBy(x => random.Next()).ToList();
    }
}

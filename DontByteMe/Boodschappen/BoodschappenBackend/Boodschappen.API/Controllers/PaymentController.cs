using System.Runtime.CompilerServices;
using Boodschappen.API.Contracts.Payment;
using Boodschappen.API.Contracts.ProductContracts;
using Boodschappen.API.Contracts.ShoppingListProductContracts;
using Boodschappen.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Boodschappen.API.Controllers
{
    [Route("Payment")]
    [ApiController]
    public class PaymentController(IPaymentService service) : ControllerBase
    {
        [HttpPost("GetCheckoutDetails")]
        public ActionResult<CheckOutResponseContract> GetFullPrice([FromBody] List<ProductIdRequestContract> products)
        {
            var total = service.GetFullPrice(products);
            List<decimal> wallet =  service.GenerateChallengingWallet(total);

            return Ok(
                new CheckOutResponseContract
                {
                    TotaalPrijs = total,
                    Wallet = wallet
                });
        }
        
        
        
    }
}

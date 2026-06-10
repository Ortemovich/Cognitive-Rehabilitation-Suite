using Boodschappen.API.Contracts.ProductContracts;
using Boodschappen.Domain.Services.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;


namespace Boodschappen.API.Controllers
{
    [Route("products")]
    [ApiController]
    public class ProductController(IProductService service) : ControllerBase
    {
        [HttpGet("genProducts/{aantal}")]
        public ActionResult<IEnumerable<ProductResponseContract>> GetAll([FromRoute] int aantal)
        {
            return Ok(service.GetRandomProducts(aantal));
        }

        [HttpGet]
        public ActionResult<IEnumerable<ProductResponseContract>> GetAll()
        {
            return service.GetAll().ToList();
        }
    }
}

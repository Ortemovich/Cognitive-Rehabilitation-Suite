using Boodschappen.Domain.Services.Interfaces;
using Boodschappen.Domain.Services.Services;
using Boodschappen.Persistence.entities.Context;
using Boodschappen.Persistence.Repositories;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);




//DB toevoegen
var connectionString = builder.Configuration.GetConnectionString("boodschappenMySQL");
var serverVersion = new MySqlServerVersion(ServerVersion.AutoDetect(connectionString));


//add context
builder.Services.AddDbContext<MyDbContext>(options =>
    options.UseMySql(connectionString, serverVersion));

//add repos
builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.AddScoped<IShoppingListRepository, ShoppingListRepository>();
builder.Services.AddScoped<IPlayerRepository, PlayerRepository>();
builder.Services.AddScoped<IScoreRepository, ScoreRepository>();

//add services
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<IShoppingListService, ShoppingListService>();
builder.Services.AddScoped<IPaymentService, PaymentService>();
builder.Services.AddScoped<IPlayerService, PlayerService>();
builder.Services.AddScoped<IScoreService, ScoreService>();
//add mapping
builder.Services.AddScoped<Boodschappen.Persistence.Mapping.MappingService>();

//allows requests from React
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        builder =>
        {
            builder.WithOrigins("http://localhost:5173")
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});

builder.Services.AddControllers();
var app = builder.Build();

app.UseCors("AllowReactApp");
app.MapControllers();
app.Run();



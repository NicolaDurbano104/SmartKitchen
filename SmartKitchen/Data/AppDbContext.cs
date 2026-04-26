using MongoDB.Driver;
using SmartKitchen.Models;
using Microsoft.Extensions.Configuration;

namespace SmartKitchen.Data;

public class AppDbContext
{
    private readonly IMongoDatabase _database;

    public AppDbContext(IConfiguration config)
    {
        var connectionString = config["MongoDB:ConnectionString"]!;
        var databaseName = config["MongoDB:DatabaseName"]!;

        var client = new MongoClient(connectionString);
        _database = client.GetDatabase(databaseName);
    }

    public IMongoCollection<User> Users =>
        _database.GetCollection<User>("Users");

    public IMongoCollection<Ingredient> Ingredients =>
        _database.GetCollection<Ingredient>("Ingredients");

    public IMongoCollection<Recipe> Recipes =>
        _database.GetCollection<Recipe>("Recipes");

    public IMongoCollection<MealPlan> MealPlans =>
        _database.GetCollection<MealPlan>("MealPlans");
}
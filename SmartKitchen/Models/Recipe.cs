using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace SmartKitchen.Models;

public class Recipe
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Instructions { get; set; } = string.Empty;
    public string UserId { get; set; } = string.Empty;
    public List<RecipeIngredient> RecipeIngredients { get; set; } = new();
}
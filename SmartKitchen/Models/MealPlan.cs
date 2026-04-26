using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace SmartKitchen.Models;

public class MealPlan
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;
    public DateTime PlannedDate { get; set; }
    public string MealType { get; set; } = string.Empty;
    public string UserId { get; set; } = string.Empty;
    public string RecipeId { get; set; } = string.Empty;
}
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace SmartKitchen.Models;

public class Ingredient
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public double Quantity { get; set; }
    public string Unit { get; set; } = string.Empty;
    public DateTime? ExpiryDate { get; set; }
    public string UserId { get; set; } = string.Empty;
}
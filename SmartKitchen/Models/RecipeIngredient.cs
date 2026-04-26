namespace SmartKitchen.Models;

public class RecipeIngredient
{
    public string IngredientName { get; set; } = string.Empty;
    public double QuantityNeeded { get; set; }
    public string Unit { get; set; } = string.Empty;
}
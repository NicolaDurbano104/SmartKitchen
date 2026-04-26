namespace SmartKitchen.DTOs;

public class ExternalRecipeDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Image { get; set; } = string.Empty;
}

public class SpoonacularResponse
{
    public List<ExternalRecipeDto> Results { get; set; } = new();
}
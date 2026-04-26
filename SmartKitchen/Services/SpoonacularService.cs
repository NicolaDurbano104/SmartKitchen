using SmartKitchen.DTOs;
using System.Text.Json;

namespace SmartKitchen.Services;

public class SpoonacularService
{
    private readonly HttpClient _http;
    private readonly string _apiKey;

    public SpoonacularService(HttpClient http, IConfiguration config)
    {
        _http = http;
        _apiKey = config["Spoonacular:ApiKey"]!;
    }

    // Cerca ricette per ingredienti (es. "pasta,pomodoro")
    public async Task<List<ExternalRecipeDto>> SearchByIngredientsAsync(string ingredients)
    {
        var url = $"https://api.spoonacular.com/recipes/findByIngredients?ingredients={ingredients}&number=5&apiKey={_apiKey}";
        var response = await _http.GetAsync(url);
        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadAsStringAsync();
        var results = JsonSerializer.Deserialize<List<ExternalRecipeDto>>(json,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

        return results ?? new List<ExternalRecipeDto>();
    }
}
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using SmartKitchen.Data;
using System.Security.Claims;

namespace SmartKitchen.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ShoppingController : ControllerBase
{
    private readonly AppDbContext _db;
    public ShoppingController(AppDbContext db) => _db = db;

    private string GetUserId() =>
        User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    // GET api/shopping/list
    [HttpGet("list")]
    public async Task<IActionResult> GetShoppingList()
    {
        var userId = GetUserId();

        var myIngredients = await _db.Ingredients
            .Find(i => i.UserId == userId)
            .ToListAsync();

        var myIngredientNames = myIngredients
            .Select(i => i.Name.Trim().ToLower())
            .ToList();

        var recipes = await _db.Recipes
            .Find(r => r.UserId == userId)
            .ToListAsync();

        var missing = recipes
            .SelectMany(r => r.RecipeIngredients
                .Where(ri => !myIngredientNames.Contains(ri.IngredientName.Trim().ToLower()))
                .Select(ri => new { ri.IngredientName, RecipeTitle = r.Title }))
            .GroupBy(x => x.IngredientName.ToLower())
            .Select(g => new
            {
                IngredientName = g.Key,
                NeededForRecipes = g.Select(x => x.RecipeTitle).Distinct()
            })
            .ToList();

        return Ok(missing);
    }
}
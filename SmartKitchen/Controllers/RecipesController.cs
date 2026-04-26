using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using SmartKitchen.Data;
using SmartKitchen.Models;
using SmartKitchen.Services;
using System.Security.Claims;

namespace SmartKitchen.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class RecipesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly SpoonacularService _spoonacular;

    public RecipesController(AppDbContext db, SpoonacularService spoonacular)
    {
        _db = db;
        _spoonacular = spoonacular;
    }

    private string GetUserId() =>
        User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    // GET api/recipes
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var recipes = await _db.Recipes
            .Find(r => r.UserId == GetUserId())
            .ToListAsync();
        return Ok(recipes);
    }

    // GET api/recipes/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var recipe = await _db.Recipes
            .Find(r => r.Id == id && r.UserId == GetUserId())
            .FirstOrDefaultAsync();
        return recipe == null ? NotFound() : Ok(recipe);
    }

    // POST api/recipes
    [HttpPost]
    public async Task<IActionResult> Create(Recipe recipe)
    {
        recipe.UserId = GetUserId();
        await _db.Recipes.InsertOneAsync(recipe);
        return CreatedAtAction(nameof(GetById), new { id = recipe.Id }, recipe);
    }

    // PUT api/recipes/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, Recipe updated)
    {
        var recipe = await _db.Recipes
            .Find(r => r.Id == id && r.UserId == GetUserId())
            .FirstOrDefaultAsync();
        if (recipe == null) return NotFound();

        updated.Id = id;
        updated.UserId = GetUserId();
        await _db.Recipes.ReplaceOneAsync(r => r.Id == id, updated);
        return NoContent();
    }

    // DELETE api/recipes/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var result = await _db.Recipes
            .DeleteOneAsync(r => r.Id == id && r.UserId == GetUserId());
        return result.DeletedCount == 0 ? NotFound() : NoContent();
    }

    // GET api/recipes/available
    [HttpGet("available")]
    public async Task<IActionResult> GetAvailable()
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

        var available = recipes.Where(r =>
            r.RecipeIngredients.All(ri =>
                myIngredientNames.Contains(ri.IngredientName.Trim().ToLower())
            )).ToList();

        return Ok(available);
    }

    // GET api/recipes/5/missing
    [HttpGet("{id}/missing")]
    public async Task<IActionResult> GetMissingIngredients(string id)
    {
        var userId = GetUserId();
        var recipe = await _db.Recipes
            .Find(r => r.Id == id && r.UserId == userId)
            .FirstOrDefaultAsync();
        if (recipe == null) return NotFound();

        var myIngredients = await _db.Ingredients
            .Find(i => i.UserId == userId)
            .ToListAsync();

        var myIngredientNames = myIngredients
            .Select(i => i.Name.Trim().ToLower())
            .ToList();

        var missing = recipe.RecipeIngredients
            .Where(ri => !myIngredientNames.Contains(ri.IngredientName.Trim().ToLower()))
            .ToList();

        return Ok(missing);
    }

    // GET api/recipes/external?ingredients=pasta,tomato
    [HttpGet("external")]
    public async Task<IActionResult> GetExternal([FromQuery] string ingredients)
    {
        var results = await _spoonacular.SearchByIngredientsAsync(ingredients);
        return Ok(results);
    }
}
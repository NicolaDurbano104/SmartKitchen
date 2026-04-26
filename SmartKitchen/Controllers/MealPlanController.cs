using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using SmartKitchen.Data;
using SmartKitchen.Models;
using System.Security.Claims;

namespace SmartKitchen.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class MealPlanController : ControllerBase
{
    private readonly AppDbContext _db;
    public MealPlanController(AppDbContext db) => _db = db;

    private string GetUserId() =>
        User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    // GET api/mealplan
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var plans = await _db.MealPlans
            .Find(m => m.UserId == GetUserId())
            .ToListAsync();

        // Per ogni piano recupera anche la ricetta
        var result = new List<object>();
        foreach (var plan in plans)
        {
            var recipe = await _db.Recipes
                .Find(r => r.Id == plan.RecipeId)
                .FirstOrDefaultAsync();
            result.Add(new
            {
                plan.Id,
                plan.PlannedDate,
                plan.MealType,
                plan.RecipeId,
                RecipeTitle = recipe?.Title
            });
        }
        return Ok(result);
    }

    // GET api/mealplan/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var plan = await _db.MealPlans
            .Find(m => m.Id == id && m.UserId == GetUserId())
            .FirstOrDefaultAsync();
        if (plan == null) return NotFound();

        var recipe = await _db.Recipes
            .Find(r => r.Id == plan.RecipeId)
            .FirstOrDefaultAsync();

        return Ok(new
        {
            plan.Id,
            plan.PlannedDate,
            plan.MealType,
            plan.RecipeId,
            RecipeTitle = recipe?.Title
        });
    }

    // POST api/mealplan
    [HttpPost]
    public async Task<IActionResult> Create(MealPlan plan)
    {
        plan.UserId = GetUserId();
        await _db.MealPlans.InsertOneAsync(plan);
        return CreatedAtAction(nameof(GetById), new { id = plan.Id }, plan);
    }

    // PUT api/mealplan/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, MealPlan updated)
    {
        var plan = await _db.MealPlans
            .Find(m => m.Id == id && m.UserId == GetUserId())
            .FirstOrDefaultAsync();
        if (plan == null) return NotFound();

        updated.Id = id;
        updated.UserId = GetUserId();
        await _db.MealPlans.ReplaceOneAsync(m => m.Id == id, updated);
        return NoContent();
    }

    // DELETE api/mealplan/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var result = await _db.MealPlans
            .DeleteOneAsync(m => m.Id == id && m.UserId == GetUserId());
        return result.DeletedCount == 0 ? NotFound() : NoContent();
    }
}
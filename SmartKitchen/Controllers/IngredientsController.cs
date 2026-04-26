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
public class IngredientsController : ControllerBase
{
    private readonly AppDbContext _db;
    public IngredientsController(AppDbContext db) => _db = db;

    private string GetUserId() =>
        User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    // GET api/ingredients
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var items = await _db.Ingredients
            .Find(i => i.UserId == GetUserId())
            .ToListAsync();
        return Ok(items);
    }

    // GET api/ingredients/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var item = await _db.Ingredients
            .Find(i => i.Id == id && i.UserId == GetUserId())
            .FirstOrDefaultAsync();
        return item == null ? NotFound() : Ok(item);
    }

    // POST api/ingredients
    [HttpPost]
    public async Task<IActionResult> Create(Ingredient ingredient)
    {
        ingredient.UserId = GetUserId();
        await _db.Ingredients.InsertOneAsync(ingredient);
        return CreatedAtAction(nameof(GetById), new { id = ingredient.Id }, ingredient);
    }

    // PUT api/ingredients/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, Ingredient updated)
    {
        var item = await _db.Ingredients
            .Find(i => i.Id == id && i.UserId == GetUserId())
            .FirstOrDefaultAsync();
        if (item == null) return NotFound();

        updated.Id = id;
        updated.UserId = GetUserId();
        await _db.Ingredients.ReplaceOneAsync(i => i.Id == id, updated);
        return NoContent();
    }

    // DELETE api/ingredients/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var result = await _db.Ingredients
            .DeleteOneAsync(i => i.Id == id && i.UserId == GetUserId());
        return result.DeletedCount == 0 ? NotFound() : NoContent();
    }

    // PATCH api/ingredients/5/quantity
    [HttpPatch("{id}/quantity")]
    public async Task<IActionResult> UpdateQuantity(string id, [FromBody] double newQuantity)
    {
        var item = await _db.Ingredients
            .Find(i => i.Id == id && i.UserId == GetUserId())
            .FirstOrDefaultAsync();
        if (item == null) return NotFound();

        var update = Builders<Ingredient>.Update.Set(i => i.Quantity, newQuantity);
        await _db.Ingredients.UpdateOneAsync(i => i.Id == id, update);
        return Ok(new { message = $"Quantità aggiornata a {newQuantity} {item.Unit}" });
    }
}
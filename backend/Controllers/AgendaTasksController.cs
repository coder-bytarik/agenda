using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AgendaApp.Data;
using myAgenta.Models;

namespace AgendaTasks.Controllers;

[Route("api/[controller]")] // Adress: api/agendatasks
[ApiController]
public class AgendaTasksController : ControllerBase
{
    private readonly AppDbContext _context;

    public AgendaTasksController(AppDbContext context)
    {
        _context = context;
    }

    // 1. GET: Get the All Tasks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<AgendaTask>>> GetTasks()
    {
        return await _context.AgendaTasks.ToListAsync();
    }

    // 2. POST: Add a new tasks
    [HttpPost]
    public async Task<ActionResult<AgendaTask>> PostTask(AgendaTask task)
    {
        _context.AgendaTasks.Add(task);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTasks), new { id = task.Id }, task);
    }

    // 3. PUT: Edit the Task
    [HttpPut("{id}")]
    public async Task<IActionResult> PutTask(int id, AgendaTask task)
    {
        if (id != task.Id)
        {
            return BadRequest();
        }

        _context.Entry(task).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.AgendaTasks.Any(e => e.Id == id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // 4. DELETE: Delete the task
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var task = await _context.AgendaTasks.FindAsync(id);
        if (task == null)
        {
            return NotFound();
        }

        _context.AgendaTasks.Remove(task);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
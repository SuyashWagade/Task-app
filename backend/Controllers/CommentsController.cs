using Microsoft.AspNetCore.Mvc;
using TaskBoardAPI.DTOs;
using TaskBoardAPI.Services;

namespace TaskBoardAPI.Controllers;

[ApiController]
[Route("api")]
public class CommentsController : ControllerBase
{
    private readonly ICommentService _service;
    public CommentsController(ICommentService service) => _service = service;

    [HttpGet("tasks/{taskId:int}/comments")]
    public async Task<IActionResult> GetByTask(int taskId)
        => Ok(await _service.GetByTaskIdAsync(taskId));

    [HttpPost("tasks/{taskId:int}/comments")]
    public async Task<IActionResult> Create(int taskId, [FromBody] CreateCommentDto dto)
    {
        var created = await _service.CreateAsync(taskId, dto);
        return StatusCode(201, created);
    }

    [HttpDelete("comments/{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var ok = await _service.DeleteAsync(id);
        return ok ? NoContent() : NotFound();
    }
}

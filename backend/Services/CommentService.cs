using Microsoft.EntityFrameworkCore;
using TaskBoardAPI.Data;
using TaskBoardAPI.DTOs;
using TaskBoardAPI.Models;

namespace TaskBoardAPI.Services;

public class CommentService : ICommentService
{
    private readonly AppDbContext _db;

    public CommentService(AppDbContext db) => _db = db;

    public async Task<IEnumerable<CommentDto>> GetByTaskIdAsync(int taskId)
    {
        return await _db.Comments
            .Where(c => c.TaskItemId == taskId)
            .OrderByDescending(c => c.CreatedAt)
            .Select(c => new CommentDto(c.Id, c.TaskItemId, c.Author, c.Body, c.CreatedAt))
            .ToListAsync();
    }

    public async Task<CommentDto> CreateAsync(int taskId, CreateCommentDto dto)
    {
        var comment = new Comment
        {
            TaskItemId = taskId,
            Author = dto.Author,
            Body = dto.Body
        };
        _db.Comments.Add(comment);
        await _db.SaveChangesAsync();
        return new CommentDto(comment.Id, comment.TaskItemId, comment.Author, comment.Body, comment.CreatedAt);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var comment = await _db.Comments.FindAsync(id);
        if (comment is null) return false;
        _db.Comments.Remove(comment);
        await _db.SaveChangesAsync();
        return true;
    }
}

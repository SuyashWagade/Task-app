using TaskBoardAPI.DTOs;

namespace TaskBoardAPI.Services;

public interface ICommentService
{
    Task<IEnumerable<CommentDto>> GetByTaskIdAsync(int taskId);
    Task<CommentDto> CreateAsync(int taskId, CreateCommentDto dto);
    Task<bool> DeleteAsync(int id);
}

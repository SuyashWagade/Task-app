using TaskBoardAPI.DTOs;

namespace TaskBoardAPI.Services;

public interface ITaskService
{
    Task<PagedResultDto<TaskItemDto>> GetAllAsync(TaskQueryParams query);
    Task<TaskItemDto?> GetByIdAsync(int id);
    Task<TaskItemDto> CreateAsync(CreateTaskItemDto dto);
    Task<TaskItemDto?> UpdateAsync(int id, UpdateTaskItemDto dto);
    Task<bool> DeleteAsync(int id);
}

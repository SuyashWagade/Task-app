using Microsoft.EntityFrameworkCore;
using TaskBoardAPI.Data;
using TaskBoardAPI.DTOs;
using TaskBoardAPI.Models;

namespace TaskBoardAPI.Services;

public class TaskService : ITaskService
{
    private readonly AppDbContext _db;

    public TaskService(AppDbContext db) => _db = db;

    private static TaskItemDto ToDto(TaskItem t, string projectName) => new(
        t.Id, t.ProjectId, projectName, t.Title, t.Description,
        t.Priority.ToString(), t.Status.ToString(),
        t.DueDate, t.CreatedAt, t.UpdatedAt,
        t.DueDate.HasValue && t.DueDate.Value < DateTime.UtcNow && t.Status != Status.Done,
        t.Comments.Count
    );

    public async Task<PagedResultDto<TaskItemDto>> GetAllAsync(TaskQueryParams query)
    {
        var q = _db.Tasks.Include(t => t.Project).Include(t => t.Comments).AsQueryable();

        if (query.ProjectId.HasValue)
            q = q.Where(t => t.ProjectId == query.ProjectId.Value);

        if (!string.IsNullOrWhiteSpace(query.Status) &&
            Enum.TryParse<Status>(query.Status, true, out var status))
            q = q.Where(t => t.Status == status);

        if (!string.IsNullOrWhiteSpace(query.Priority) &&
            Enum.TryParse<Priority>(query.Priority, true, out var priority))
            q = q.Where(t => t.Priority == priority);

        q = (query.SortBy?.ToLower(), query.SortDir?.ToLower()) switch
        {
            ("duedate", "asc")     => q.OrderBy(t => t.DueDate),
            ("duedate", _)         => q.OrderByDescending(t => t.DueDate),
            ("priority", "asc")    => q.OrderBy(t => t.Priority),
            ("priority", _)        => q.OrderByDescending(t => t.Priority),
            ("createdat", "asc")   => q.OrderBy(t => t.CreatedAt),
            ("createdat", _)       => q.OrderByDescending(t => t.CreatedAt),
            _                      => q.OrderByDescending(t => t.CreatedAt)
        };

        var total = await q.CountAsync();
        var page = query.Page < 1 ? 1 : query.Page;
        var pageSize = query.PageSize < 1 ? 10 : query.PageSize;
        var items = await q.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();
        var dtos = items.Select(t => ToDto(t, t.Project.Name));
        var totalPages = (int)Math.Ceiling(total / (double)pageSize);
        return new PagedResultDto<TaskItemDto>(dtos, total, page, pageSize, totalPages);
    }

    public async Task<TaskItemDto?> GetByIdAsync(int id)
    {
        var t = await _db.Tasks.Include(x => x.Project).Include(x => x.Comments)
                                .FirstOrDefaultAsync(x => x.Id == id);
        return t is null ? null : ToDto(t, t.Project.Name);
    }

    public async Task<TaskItemDto> CreateAsync(CreateTaskItemDto dto)
    {
        if (!Enum.TryParse<Priority>(dto.Priority, true, out var priority)) priority = Priority.Medium;
        if (!Enum.TryParse<Status>(dto.Status, true, out var status)) status = Status.Todo;

        var task = new TaskItem
        {
            ProjectId = dto.ProjectId,
            Title = dto.Title,
            Description = dto.Description,
            Priority = priority,
            Status = status,
            DueDate = dto.DueDate
        };
        _db.Tasks.Add(task);
        await _db.SaveChangesAsync();

        var project = await _db.Projects.FindAsync(dto.ProjectId);
        return ToDto(task, project?.Name ?? "");
    }

    public async Task<TaskItemDto?> UpdateAsync(int id, UpdateTaskItemDto dto)
    {
        var task = await _db.Tasks.Include(t => t.Project).Include(t => t.Comments)
                                   .FirstOrDefaultAsync(t => t.Id == id);
        if (task is null) return null;

        if (!Enum.TryParse<Priority>(dto.Priority, true, out var priority)) priority = Priority.Medium;
        if (!Enum.TryParse<Status>(dto.Status, true, out var status)) status = Status.Todo;

        task.Title = dto.Title;
        task.Description = dto.Description;
        task.Priority = priority;
        task.Status = status;
        task.DueDate = dto.DueDate;
        task.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return ToDto(task, task.Project.Name);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null) return false;
        _db.Tasks.Remove(task);
        await _db.SaveChangesAsync();
        return true;
    }
}

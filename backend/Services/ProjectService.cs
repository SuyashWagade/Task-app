using Microsoft.EntityFrameworkCore;
using TaskBoardAPI.Data;
using TaskBoardAPI.DTOs;
using TaskBoardAPI.Models;

namespace TaskBoardAPI.Services;

public class ProjectService : IProjectService
{
    private readonly AppDbContext _db;

    public ProjectService(AppDbContext db) => _db = db;

    private static Dictionary<string, int> BuildStatusCounts(IEnumerable<TaskItem> tasks) => new()
    {
        ["Todo"]       = tasks.Count(t => t.Status == Status.Todo),
        ["InProgress"] = tasks.Count(t => t.Status == Status.InProgress),
        ["InReview"]   = tasks.Count(t => t.Status == Status.InReview),
        ["Done"]       = tasks.Count(t => t.Status == Status.Done),
    };

    private static ProjectDto ToDto(Project p) => new(
        p.Id, p.Name, p.Description, p.CreatedAt, p.Tasks.Count,
        BuildStatusCounts(p.Tasks));

    public async Task<IEnumerable<ProjectDto>> GetAllAsync()
    {
        // Load with tasks so we can compute status counts client-side
        var projects = await _db.Projects
            .Include(p => p.Tasks)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

        return projects.Select(ToDto);
    }

    public async Task<ProjectDto?> GetByIdAsync(int id)
    {
        var p = await _db.Projects.Include(x => x.Tasks).FirstOrDefaultAsync(x => x.Id == id);
        return p is null ? null : ToDto(p);
    }

    public async Task<ProjectDto> CreateAsync(CreateProjectDto dto)
    {
        var project = new Project { Name = dto.Name.Trim(), Description = dto.Description?.Trim(), Tasks = new List<TaskItem>() };
        _db.Projects.Add(project);
        await _db.SaveChangesAsync();
        return ToDto(project);
    }

    public async Task<ProjectDto?> UpdateAsync(int id, UpdateProjectDto dto)
    {
        var project = await _db.Projects.Include(p => p.Tasks).FirstOrDefaultAsync(p => p.Id == id);
        if (project is null) return null;
        project.Name = dto.Name.Trim();
        project.Description = dto.Description?.Trim();
        await _db.SaveChangesAsync();
        return ToDto(project);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var project = await _db.Projects.FindAsync(id);
        if (project is null) return false;
        _db.Projects.Remove(project);
        await _db.SaveChangesAsync();
        return true;
    }
}

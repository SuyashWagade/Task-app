using Microsoft.EntityFrameworkCore;
using TaskBoardAPI.Data;
using TaskBoardAPI.DTOs;
using TaskBoardAPI.Models;

namespace TaskBoardAPI.Services;

public class DashboardService : IDashboardService
{
    private readonly AppDbContext _db;

    public DashboardService(AppDbContext db) => _db = db;

    public async Task<DashboardSummaryDto> GetSummaryAsync()
    {
        var now = DateTime.UtcNow;
        var sevenDaysLater = now.AddDays(7);

        var totalProjects = await _db.Projects.CountAsync();

        // Single query for all task counts
        var tasks = await _db.Tasks
            .Select(t => new { t.Status, t.DueDate })
            .ToListAsync();

        var totalTasks    = tasks.Count;
        var todoCount      = tasks.Count(t => t.Status == Status.Todo);
        var inProgressCount = tasks.Count(t => t.Status == Status.InProgress);
        var inReviewCount  = tasks.Count(t => t.Status == Status.InReview);
        var doneCount      = tasks.Count(t => t.Status == Status.Done);
        var overdueCount   = tasks.Count(t => t.DueDate.HasValue && t.DueDate.Value < now && t.Status != Status.Done);
        var dueSoonCount   = tasks.Count(t =>
            t.DueDate.HasValue &&
            t.DueDate.Value >= now &&
            t.DueDate.Value <= sevenDaysLater &&
            t.Status != Status.Done);

        var recentProjects = await _db.Projects
            .Include(p => p.Tasks)
            .OrderByDescending(p => p.CreatedAt)
            .Take(5)
            .Select(p => new ProjectSummaryDto(
                p.Id, p.Name, p.Tasks.Count, p.Tasks.Count(t => t.Status == Status.Done)))
            .ToListAsync();

        return new DashboardSummaryDto(
            totalProjects, totalTasks,
            todoCount, inProgressCount, inReviewCount, doneCount,
            overdueCount, dueSoonCount, recentProjects);
    }
}

namespace TaskBoardAPI.DTOs;

public record DashboardSummaryDto(
    int TotalProjects,
    int TotalTasks,
    int TodoCount,
    int InProgressCount,
    int InReviewCount,
    int DoneCount,
    int OverdueCount,
    int DueSoonCount,
    IEnumerable<ProjectSummaryDto> RecentProjects
);

public record ProjectSummaryDto(int Id, string Name, int TaskCount, int DoneCount);

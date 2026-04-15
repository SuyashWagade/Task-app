namespace TaskBoardAPI.DTOs;

public record ProjectDto(
    int Id,
    string Name,
    string? Description,
    DateTime CreatedAt,
    int TaskCount,
    Dictionary<string, int>? StatusCounts = null
);

public record CreateProjectDto(string Name, string? Description);
public record UpdateProjectDto(string Name, string? Description);

namespace TaskBoardAPI.DTOs;

public record TaskItemDto(
    int Id,
    int ProjectId,
    string ProjectName,
    string Title,
    string? Description,
    string Priority,
    string Status,
    DateTime? DueDate,
    DateTime CreatedAt,
    DateTime UpdatedAt,
    bool IsOverdue,
    int CommentCount
);

public record CreateTaskItemDto(
    int ProjectId,
    string Title,
    string? Description,
    string Priority,
    string Status,
    DateTime? DueDate
);

public record UpdateTaskItemDto(
    string Title,
    string? Description,
    string Priority,
    string Status,
    DateTime? DueDate
);

public record TaskQueryParams
{
    public int? ProjectId { get; init; }
    public string? Status { get; init; }
    public string? Priority { get; init; }
    public string? SortBy { get; init; } // dueDate | priority | createdAt
    public string? SortDir { get; init; } // asc | desc
    public int Page { get; init; } = 1;
    public int PageSize { get; init; } = 10;
}

public record PagedResultDto<T>(IEnumerable<T> Items, int TotalCount, int Page, int PageSize, int TotalPages);

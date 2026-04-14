using TaskBoardAPI.DTOs;

namespace TaskBoardAPI.Services;

public interface IDashboardService
{
    Task<DashboardSummaryDto> GetSummaryAsync();
}

namespace TaskBoardAPI.Models;

public class Comment
{
    public int Id { get; set; }
    public int TaskItemId { get; set; }
    public string Author { get; set; } = string.Empty;
    public string Body { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public TaskItem TaskItem { get; set; } = null!;
}

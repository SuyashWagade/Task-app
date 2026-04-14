namespace TaskBoardAPI.DTOs;

public record CommentDto(int Id, int TaskItemId, string Author, string Body, DateTime CreatedAt);
public record CreateCommentDto(string Author, string Body);

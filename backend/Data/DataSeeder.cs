using Microsoft.EntityFrameworkCore;
using TaskBoardAPI.Data;
using TaskBoardAPI.Models;

namespace TaskBoardAPI.Data;

public static class DataSeeder
{
    public static async Task SeedAsync(AppDbContext db)
    {
        if (await db.Projects.AnyAsync()) return;

        var project1 = new Project
        {
            Name = "E-Commerce Platform",
            Description = "Building a scalable e-commerce platform with microservices architecture.",
            CreatedAt = DateTime.UtcNow.AddDays(-30)
        };
        var project2 = new Project
        {
            Name = "Mobile App Redesign",
            Description = "Redesigning the mobile app UI/UX for improved user engagement.",
            CreatedAt = DateTime.UtcNow.AddDays(-15)
        };

        db.Projects.AddRange(project1, project2);
        await db.SaveChangesAsync();

        var tasks = new List<TaskItem>
        {
            new TaskItem { ProjectId = project1.Id, Title = "Setup CI/CD Pipeline", Description = "Configure GitHub Actions for automated deployment.", Priority = Priority.High, Status = Status.Done, DueDate = DateTime.UtcNow.AddDays(-5), CreatedAt = DateTime.UtcNow.AddDays(-28), UpdatedAt = DateTime.UtcNow.AddDays(-3) },
            new TaskItem { ProjectId = project1.Id, Title = "Design Database Schema", Description = "Create ERD and finalize PostgreSQL schema.", Priority = Priority.Critical, Status = Status.Done, DueDate = DateTime.UtcNow.AddDays(-10), CreatedAt = DateTime.UtcNow.AddDays(-27), UpdatedAt = DateTime.UtcNow.AddDays(-8) },
            new TaskItem { ProjectId = project1.Id, Title = "Implement Auth Service", Description = "JWT-based authentication with refresh tokens.", Priority = Priority.High, Status = Status.InProgress, DueDate = DateTime.UtcNow.AddDays(3), CreatedAt = DateTime.UtcNow.AddDays(-20), UpdatedAt = DateTime.UtcNow.AddDays(-1) },
            new TaskItem { ProjectId = project1.Id, Title = "Product Catalog API", Description = "REST API for product listing, search, and filtering.", Priority = Priority.Medium, Status = Status.InProgress, DueDate = DateTime.UtcNow.AddDays(5), CreatedAt = DateTime.UtcNow.AddDays(-18), UpdatedAt = DateTime.UtcNow.AddDays(-2) },
            new TaskItem { ProjectId = project1.Id, Title = "Shopping Cart Service", Description = "Cart management with Redis caching.", Priority = Priority.Medium, Status = Status.Todo, DueDate = DateTime.UtcNow.AddDays(10), CreatedAt = DateTime.UtcNow.AddDays(-10), UpdatedAt = DateTime.UtcNow.AddDays(-10) },
            new TaskItem { ProjectId = project1.Id, Title = "Payment Gateway Integration", Description = "Stripe and Razorpay integrations.", Priority = Priority.Critical, Status = Status.Todo, DueDate = DateTime.UtcNow.AddDays(-2), CreatedAt = DateTime.UtcNow.AddDays(-8), UpdatedAt = DateTime.UtcNow.AddDays(-8) },
            new TaskItem { ProjectId = project1.Id, Title = "Order Management System", Description = "Track order status and send email notifications.", Priority = Priority.High, Status = Status.InReview, DueDate = DateTime.UtcNow.AddDays(7), CreatedAt = DateTime.UtcNow.AddDays(-12), UpdatedAt = DateTime.UtcNow },
            new TaskItem { ProjectId = project2.Id, Title = "User Research & Interviews", Description = "Conduct 10 user interviews and synthesize findings.", Priority = Priority.High, Status = Status.Done, DueDate = DateTime.UtcNow.AddDays(-12), CreatedAt = DateTime.UtcNow.AddDays(-15), UpdatedAt = DateTime.UtcNow.AddDays(-10) },
            new TaskItem { ProjectId = project2.Id, Title = "Wireframe Home Screen", Description = "Lo-fi wireframes for the new home screen.", Priority = Priority.Medium, Status = Status.Done, DueDate = DateTime.UtcNow.AddDays(-8), CreatedAt = DateTime.UtcNow.AddDays(-14), UpdatedAt = DateTime.UtcNow.AddDays(-7) },
            new TaskItem { ProjectId = project2.Id, Title = "Design System Tokens", Description = "Define color, typography, and spacing tokens.", Priority = Priority.Medium, Status = Status.InProgress, DueDate = DateTime.UtcNow.AddDays(2), CreatedAt = DateTime.UtcNow.AddDays(-10), UpdatedAt = DateTime.UtcNow.AddDays(-1) },
            new TaskItem { ProjectId = project2.Id, Title = "Prototype Navigation Flow", Description = "Interactive prototype of the new tab navigation.", Priority = Priority.Low, Status = Status.Todo, DueDate = DateTime.UtcNow.AddDays(-1), CreatedAt = DateTime.UtcNow.AddDays(-6), UpdatedAt = DateTime.UtcNow.AddDays(-6) },
            new TaskItem { ProjectId = project2.Id, Title = "Usability Testing Round 2", Description = "Test prototype with 5 users and document issues.", Priority = Priority.High, Status = Status.Todo, DueDate = DateTime.UtcNow.AddDays(14), CreatedAt = DateTime.UtcNow.AddDays(-4), UpdatedAt = DateTime.UtcNow.AddDays(-4) }
        };

        db.Tasks.AddRange(tasks);
        await db.SaveChangesAsync();

        var comments = new List<Comment>
        {
            new Comment { TaskItemId = tasks[0].Id, Author = "Alice Johnson", Body = "Pipeline is running perfectly. Deployment time reduced by 40%!", CreatedAt = DateTime.UtcNow.AddDays(-3) },
            new Comment { TaskItemId = tasks[0].Id, Author = "Bob Smith", Body = "Great work! Added staging environment as well.", CreatedAt = DateTime.UtcNow.AddDays(-2) },
            new Comment { TaskItemId = tasks[2].Id, Author = "Carol White", Body = "Working on the refresh token rotation logic. Should be done by tomorrow.", CreatedAt = DateTime.UtcNow.AddDays(-1) },
            new Comment { TaskItemId = tasks[2].Id, Author = "David Lee", Body = "Remember to add rate limiting on the login endpoint.", CreatedAt = DateTime.UtcNow.AddHours(-5) },
            new Comment { TaskItemId = tasks[6].Id, Author = "Alice Johnson", Body = "Order status emails are working in staging. Ready for review.", CreatedAt = DateTime.UtcNow.AddHours(-2) },
            new Comment { TaskItemId = tasks[7].Id, Author = "Emily Davis", Body = "Users love the new navigation pattern. 90% positive feedback.", CreatedAt = DateTime.UtcNow.AddDays(-9) },
        };

        db.Comments.AddRange(comments);
        await db.SaveChangesAsync();
    }
}

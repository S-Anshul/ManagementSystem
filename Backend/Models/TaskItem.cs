using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

public class TaskItem
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;
    
    public DateTime? DueDate { get; set; }
    
    public bool IsCompleted { get; set; } = false;
    
    // Foreign Key
    public int ProjectId { get; set; }
    public Project Project { get; set; } = null!;
}
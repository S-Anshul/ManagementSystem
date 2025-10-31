namespace Backend.Services;

public interface IAuthService
{
    string GenerateJwtToken(int userId, string username);
    string HashPassword(string password);
    bool VerifyPassword(string password, string passwordHash);
}
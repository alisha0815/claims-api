namespace ClaimsApi.Dtos.Auth;

public record SignupResponse(string AccessToken, DateTimeOffset ExpiresAt, string RefreshToken);

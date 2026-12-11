using ClaimsApi.Dtos.Auth;

namespace ClaimsApi.Services.Auth;

public record SignupResult(RegisterStatus Status, SignupResponse? Response);

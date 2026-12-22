using System.Security.Claims;
using SGE.Aplicacion.Estadisticas;

namespace SGE.WebApi.Endpoints;

public static class EstadisticasEndpoints
{
    public static IEndpointRouteBuilder MapEstadisticasEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/estadisticas/dashboard",
            (ClaimsPrincipal user, ObtenerEstadisticasDashboardUseCase useCase) =>
            {
                var idUsuario = Guid.Parse(user.FindFirst("ID")!.Value);
                return Results.Ok(useCase.Ejecutar(idUsuario));
            })
            .RequireAuthorization();

        return app;
    }
}

using SGE.Aplicacion.Mail;

namespace SGE.WebApi.Endpoints;

public static class Opiniones
{
    public static IEndpointRouteBuilder MapOpinionesEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapPost("/opiniones/enviar",
            async (OpinionRequest request, EnviarOpinionUseCase useCase) =>
            {
                if (string.IsNullOrEmpty(request.Texto))
                    return Results.BadRequest(new
                    {
                        mensaje = "la opinion no puede estar vacia"
                    });
                await useCase.Ejecutar(
                    "Nueva opinion de un usuario", request.Texto);

                return Results.Ok(new
                {
                    mensaje = "Opinion enviada correctamente"
                });
                
            })
            .RequireAuthorization();

            return app;
    }
}

public record OpinionRequest(string Texto);
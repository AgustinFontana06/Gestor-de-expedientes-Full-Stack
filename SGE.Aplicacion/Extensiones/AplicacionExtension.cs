using SGE.Aplicacion.Expedientes.Agregar;
using SGE.Aplicacion.Expedientes.Eliminar;
using SGE.Aplicacion.Expedientes.Modificar;
using SGE.Aplicacion.Expedientes.ObtenerTodos;
using SGE.Aplicacion.Expedientes;
using SGE.Aplicacion.Tramites.Agregar;
using SGE.Aplicacion.Tramites.Eliminar;
using SGE.Aplicacion.Tramites.Modificar;
using SGE.Aplicacion.Tramites.ObtenerExpedientePorId;
using SGE.Aplicacion.Tramites.ObtenerPorId;
using SGE.Aplicacion.Tramites;
using SGE.Aplicacion.Usuarios.Registrar;
using SGE.Aplicacion.Usuarios.Login;
using SGE.Aplicacion.Usuarios.Modificar;
using SGE.Aplicacion.Usuarios.Admin; 
using SGE.Aplicacion.Usuarios.Obtener;
using SGE.Aplicacion.Abstracciones;
using SGE.Aplicacion.Estadisticas;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using SGE.Aplicacion.Mail;


namespace SGE.Aplicacion.Extensiones;

public static class AplicacionExtension
{
    public static IServiceCollection AddAplicacion(this IServiceCollection services, IConfiguration configuration)
    {  
        //se crea una sola instancia por peticion
        //expedientes
        services.AddScoped<AgregarExpedienteUseCase>();
        services.AddScoped<EliminarExpedienteUseCase>();
        services.AddScoped<ModificarCaratulaExpedienteUseCase>();
        services.AddScoped<CambiarEstadoUseCase>();
        services.AddScoped<ObtenerTodosUseCase>();
        services.AddScoped<SGE.Aplicacion.Expedientes.ObtenerPorId.ObtenerPorIdUseCase>();

        //tramites
        services.AddScoped<AgregarTramiteUseCase>();
        services.AddScoped<EliminarTramiteUseCase>();
        services.AddScoped<ModificarTramiteUseCase>();
        services.AddScoped<SGE.Aplicacion.Tramites.ObtenerPorId.ObtenerPorIdUseCase>();
        services.AddScoped<ObtenerPorExpedienteIdUseCase>();

        //servicios
        services.AddScoped<IActualizacionEstadoExpedienteService, ActualizacionEstadoExpedienteService>();
        services.AddScoped<ObtenerEstadisticasDashboardUseCase>();
        services.AddScoped<EnviarOpinionUseCase>();

        //usuarios
        services.AddScoped<RegistrarUsuarioUseCase>();
        services.AddScoped<LoginUsuarioUseCase>();
        services.AddScoped<ModificarMisDatosUseCase>();
        services.AddScoped<ObtenerMisDatosUseCase>();
        

        //admin
        services.AddScoped<ListarUsuariosUseCase>();
        services.AddScoped<EliminarUsuarioUseCase>();
        services.AddScoped<AgregarPermisosUsuarioUseCase>();
        services.AddScoped<EliminarPermisosUsuarioUseCase>();
        services.AddScoped<ObtenerUsuarioPorIdUseCase>();

        return services;
    }
}
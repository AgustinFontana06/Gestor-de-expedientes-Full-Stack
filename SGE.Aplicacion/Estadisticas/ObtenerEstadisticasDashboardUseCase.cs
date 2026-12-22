using SGE.Aplicacion.Abstracciones;
using SGE.Dominio.Expedientes;

namespace SGE.Aplicacion.Estadisticas;

public class ObtenerEstadisticasDashboardUseCase(
    IExpedienteRepository expedienteRepository,
    ITramiteRepository tramiteRepository)
{
    public EstadisticasDashboardDto Ejecutar(Guid idUsuario)
    {
        var expedientes = expedienteRepository.ObtenerTodos().ToList();
        var tramites = tramiteRepository.ObtenerTodos().ToList();

        var misExpedientes = expedientes
            .Where(expediente => expediente.UsuarioCreadorId == idUsuario)
            .ToList();

        var usuariosQueInteractuaron = expedientes
            .Select(expediente => expediente.UsuarioCreadorId)
            .Concat(expedientes.Select(expediente => expediente.UsuarioUltimoCambio))
            .Concat(tramites.Select(tramite => tramite.UsuarioUltimoCambio))
            .Where(id => id != Guid.Empty)
            .Distinct()
            .Count();

        var idsMisExpedientes = misExpedientes.Select(expediente => expediente.Id).ToHashSet();
        var usuariosDeMisExpedientes = misExpedientes
            .Select(expediente => expediente.UsuarioCreadorId)
            .Concat(misExpedientes.Select(expediente => expediente.UsuarioUltimoCambio))
            .Concat(tramites
                .Where(tramite => idsMisExpedientes.Contains(tramite.ExpedienteId))
                .Select(tramite => tramite.UsuarioUltimoCambio))
            .Where(id => id != Guid.Empty)
            .Distinct()
            .Count();

        return new EstadisticasDashboardDto
        {
            TotalExpedientes = expedientes.Count,
            ExpedientesEnTramite = expedientes.Count(expediente =>
                expediente.Estado is EstadoExpediente.ParaResolver
                    or EstadoExpediente.ConResolucion
                    or EstadoExpediente.EnNotificacion),
            ExpedientesFinalizados = expedientes.Count(expediente =>
                expediente.Estado == EstadoExpediente.Finalizado),
            ExpedientesPendientes = expedientes.Count(expediente =>
                expediente.Estado != EstadoExpediente.Finalizado),
            TotalTramites = tramites.Count,
            UsuariosQueInteractuaron = usuariosQueInteractuaron,

            MisExpedientesCreados = misExpedientes.Count,
            MisExpedientesPendientes = misExpedientes.Count(expediente =>
                expediente.Estado != EstadoExpediente.Finalizado),
            MisExpedientesFinalizados = misExpedientes.Count(expediente =>
                expediente.Estado == EstadoExpediente.Finalizado),
            MisTramitesRegistrados = tramites.Count(tramite =>
                tramite.UsuarioUltimoCambio == idUsuario),
            UsuariosQueInteractuaronConMisExpedientes = usuariosDeMisExpedientes
        };
    }
}

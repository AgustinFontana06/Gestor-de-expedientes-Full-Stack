namespace SGE.Aplicacion.Expedientes.ObtenerPorId;
using SGE.Dominio.Expedientes;
using SGE.Aplicacion.Expedientes;
using SGE.Aplicacion.Excepciones;
using SGE.Aplicacion.Abstracciones;

public class ObtenerPorIdUseCase(IExpedienteRepository repositorioExpediente, ITramiteRepository repositorioTramite)
{
    public ObtenerPorIdResponse Ejecutar(ObtenerPorIdRequest request)
    {

        Expediente? expediente = repositorioExpediente.ObtenerPorId(request.ExpedienteId);

        if (expediente == null)
            throw new EntidadNoEncontradaException($"No se encontro un expediente con id {request.ExpedienteId}");

        var tramites = repositorioTramite.ObtenerPorExpedienteId(request.ExpedienteId);

        return new ObtenerPorIdResponse(
            expediente.Id,
            expediente.Caratula.Texto,
            expediente.Estado,
            expediente.FechaCreacion,
            expediente.FechaUltimaModificacion,
            expediente.UsuarioUltimoCambio,
            expediente.UsuarioCreadorId,
            tramites
        );
    }
}
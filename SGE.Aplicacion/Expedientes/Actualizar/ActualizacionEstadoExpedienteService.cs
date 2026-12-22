namespace SGE.Aplicacion.Expedientes;

using SGE.Aplicacion.Excepciones;
using SGE.Aplicacion.Abstracciones;
using SGE.Aplicacion.Tramites;
using SGE.Dominio.Expedientes;
using SGE.Dominio.Tramites;
using System.Linq;

public class ActualizacionEstadoExpedienteService(IExpedienteRepository repositorioExpediente, ITramiteRepository repositorioTramite) : IActualizacionEstadoExpedienteService
{
    public void ActualizacionEstado(Guid ExpedienteId, Guid idUsuario)
    {
        Expediente? exp = repositorioExpediente.ObtenerPorId(ExpedienteId); 

        if(exp == null)
        {
            throw new EntidadNoEncontradaException($"No se encontro el expediente con el id {ExpedienteId}");
        }

        Tramite? ultimoTramite = repositorioTramite
            .ObtenerPorExpedienteId(ExpedienteId)
            .OrderBy(tramite => tramite.FechaCreacion)
            .LastOrDefault();

        bool cambio = exp.ActualizarEstado(ultimoTramite?.Etiqueta, idUsuario);

        if (cambio)
        {
            repositorioExpediente.Modificar(exp);
        }
    }
}
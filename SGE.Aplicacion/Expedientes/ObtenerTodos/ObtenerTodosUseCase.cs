namespace SGE.Aplicacion.Expedientes.ObtenerTodos;
using SGE.Dominio.Expedientes;
using SGE.Aplicacion.Expedientes;
using SGE.Aplicacion.Expedientes.ObtenerPorId;
using SGE.Aplicacion.Abstracciones;

public class ObtenerTodosUseCase(IExpedienteRepository repositorio)
{
    public ObtenerTodosResponse Ejecutar(ObtenerTodosRequest request)
    {
        IEnumerable<Expediente> expedientes = repositorio.ObtenerTodos();

        //por cada Expediente encontrado, crea un Dto de respuesta
        var respuesta = expedientes.Select(e => new ExpedienteResumen(
            e.Id,
            e.Caratula.Texto,
            e.Estado,
            e.FechaCreacion,
            e.FechaUltimaModificacion,
            e.UsuarioUltimoCambio,
            e.UsuarioCreadorId
        ));

        //envio toda la lista de dtos
        return new ObtenerTodosResponse(respuesta);
    }
}
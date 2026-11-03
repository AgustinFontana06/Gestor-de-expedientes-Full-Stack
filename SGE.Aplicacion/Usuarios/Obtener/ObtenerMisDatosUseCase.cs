namespace SGE.Aplicacion.Usuarios.Obtener;
using SGE.Aplicacion.Abstracciones;
using SGE.Aplicacion.Excepciones;

public class ObtenerMisDatosUseCase(IUsuarioRepository usuarioRepository)
{
    public ObtenerMisDatosResponse Ejecutar(ObtenerMisDatosRequest request)
    {
        var usuario = usuarioRepository.ObtenerPorId(request.idUsuario);
        if(usuario == null)
        {
            throw new EntidadNoEncontradaException("Usuario no encontrado");
        }

        return new ObtenerMisDatosResponse(
            usuario.Id,
            usuario.Nombre,
            usuario.Email.ToString(),
            usuario.EsAdministrador,
            usuario.ListaDePermisos
        );
    }
}
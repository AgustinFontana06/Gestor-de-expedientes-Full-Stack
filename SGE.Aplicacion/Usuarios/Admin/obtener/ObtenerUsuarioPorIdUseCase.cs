namespace SGE.Aplicacion.Usuarios.Admin;
using SGE.Aplicacion.Abstracciones;
using SGE.Aplicacion.Excepciones;

public class ObtenerUsuarioPorIdUseCase(IUsuarioRepository usuarioRepository)
{
    public ObtenerUsuarioPorIdResponse Ejecutar(ObtenerUsuarioPorIdRequest request)
    {
        var admin = usuarioRepository.ObtenerPorId(request.idAdmin);
        if (admin == null || !admin.EsAdministrador)
            throw new AutorizacionException("Solo un administrador puede ver los datos de otros usuarios.");

        var usuario = usuarioRepository.ObtenerPorId(request.idUsuario);
        if (usuario == null)
            throw new EntidadNoEncontradaException($"No se encontró el usuario con id {request.idUsuario}.");

        return new ObtenerUsuarioPorIdResponse(
            usuario.Id,
            usuario.Nombre,
            usuario.Email.ToString(),
            usuario.EsAdministrador,
            usuario.ListaDePermisos
        );
    }
}
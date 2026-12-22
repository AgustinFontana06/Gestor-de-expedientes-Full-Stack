using SGE.Aplicacion.Abstracciones;
using SGE.Aplicacion.Excepciones;
using SGE.Dominio.Usuarios;


namespace SGE.Aplicacion.Usuarios.Modificar;
public class ModificarMisDatosUseCase(IUsuarioRepository usuarioRepository, IUnidadDeTrabajo udt, IHashService hashService)
{
    public ModificarMisDatosResponse Ejecutar(ModificarMisDatosRequest request, Guid usuarioAutenticadoId)
    {
        var usuario = usuarioRepository.ObtenerPorId(usuarioAutenticadoId);
        if (usuario == null)
        {
            throw new EntidadNoEncontradaException("Usuario no encontrado");
        }

        if (string.IsNullOrEmpty(request.nombre))
        {
            throw new ArgumentException("el nombre no puede estar vacio");
        }

        if (string.IsNullOrEmpty(request.email))
        {
            throw new ArgumentException("el mail no puede estar vacio");
        }


        if (string.IsNullOrEmpty(request.contraseña))
        {
            throw new ArgumentException("la contraseña no puede estar vacia");
        }
        
        usuario.ModificarDatos(request.nombre, DireccionEmail.Parse(request.email), hashService.Hash(request.contraseña));

        usuarioRepository.Modificar(usuario);
        udt.Guardar();
        return new ModificarMisDatosResponse(usuario.Id);
    }
}
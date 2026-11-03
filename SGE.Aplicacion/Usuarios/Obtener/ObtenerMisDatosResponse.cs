namespace SGE.Aplicacion.Usuarios.Obtener;
using SGE.Dominio.Permisos;

public record ObtenerMisDatosResponse(
    Guid id,
    string nombre,
    string email,
    bool esAdministrador,
    IEnumerable<Permiso> permisos
);
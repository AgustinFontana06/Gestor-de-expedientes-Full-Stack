namespace SGE.Aplicacion.Usuarios.Admin;
using SGE.Dominio.Permisos;

public record ObtenerUsuarioPorIdResponse(
    Guid id,
    string nombre,
    string email,
    bool esAdministrador,
    IEnumerable<Permiso> permisos
);
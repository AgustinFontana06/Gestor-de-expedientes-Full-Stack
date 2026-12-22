namespace SGE.Aplicacion.Tramites.Agregar;
using SGE.Dominio.Tramites;

public record AgregarTramiteRequest(string contenidoText, EtiquetaTramite Etiqueta);
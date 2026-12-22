public class EstadisticasDashboardDto
{
    public int TotalExpedientes { get; set; }
    public int ExpedientesEnTramite { get; set; }
    public int ExpedientesFinalizados { get; set; }
    public int ExpedientesPendientes { get; set; }
    public int TotalTramites { get; set; }
    public int UsuariosQueInteractuaron { get; set; }

    public int MisExpedientesCreados { get; set; }
    public int MisExpedientesPendientes { get; set; }
    public int MisExpedientesFinalizados { get; set; }
    public int MisTramitesRegistrados { get; set; }
    public int UsuariosQueInteractuaronConMisExpedientes { get; set; }
}
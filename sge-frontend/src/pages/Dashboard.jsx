import "./Dashboard.css";
import { useEffect, useState } from "react";
import "./Dashboard.css";
import { obtenerEstadisticasDashboard } from "../services/estadisticasService";

function Dashboard(){
    const name = localStorage.getItem("nombre");
    const [tipoEstadisticas, setTipoEstadisticas] = useState("personales");
    const [estadisticas, setEstadisticas] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        obtenerEstadisticasDashboard()
            .then(setEstadisticas)
            .catch((error) => setError(error.message));
    }, []);

    return(
    <>
        <h1>Bienvenido, {name} </h1>

        {error && <p role="alert">{error}</p>}

        {tipoEstadisticas === "personales" ? (
            <section className="actividad">

            <div className="actividad-header">
            <h2>Mi Actividad</h2>
            <div className="selector-estadisticas">
                <label htmlFor="estadisticas">Visualizar:</label>
                <select
                    id="estadisticas"
                    value={tipoEstadisticas}
                    onChange={(e) => setTipoEstadisticas(e.target.value)}
                >
                    <option value="personales">Mis estadisticas</option>
                    <option value="sistema">Estadisticas del sistema</option>
                </select>
            </div>
            </div>

            
            <p className="actividad-subtitulo">Estadisticas del usuario</p>

            <div className="actividad-grid">
                <div className="container1">
                    <span className="actividad-expedientescreados">
                        Expedientes creados: {estadisticas?.misExpedientesCreados ?? 0}
                    </span>
                    <span className="actividad-pendientes">
                        Pendientes: {estadisticas?.misExpedientesPendientes ?? 0}
                    </span>
                </div>
                <div className="container2">
                    <span className="actividad-finalizados">
                        Finalizados: {estadisticas?.misExpedientesFinalizados ?? 0}
                    </span>
                    <span className="actividad-tramitesregistrados">
                        Tramites registrados: {estadisticas?.misTramitesRegistrados ?? 0}
                    </span>
                </div>
            </div>

            <div className="actividad-ancha">
                <span>
                    Usuarios que interactuaron: {estadisticas?.usuariosQueInteractuaronConMisExpedientes ?? 0}
                </span>
            </div>
        </section>
        ) : (
            <section className="actividad-sistema">
            
            <div className="actividad-header">
            <h2>Actividad general del sistema</h2>
            <div className="selector-estadisticas">
                <label htmlFor="estadisticas">Visualizar:</label>
                <select
                    id="estadisticas"
                    value={tipoEstadisticas}
                    onChange={(e) => setTipoEstadisticas(e.target.value)}
                >
                    <option value="personales">Mis estadisticas</option>
                    <option value="sistema">Estadisticas del sistema</option>
                </select>
            </div>
            </div>
            

            
            <p className="actividad-subtitulo-sistema">Estadisticas globales</p>

            <div className="actividad-grid-sistema">
                <div className="container1">
                    <span className="actividad-expedientestotales">
                        Expedientes totales: {estadisticas?.totalExpedientes ?? 0}
                    </span>
                    <span className="actividad-expedientespendientes">
                        Expedientes pendientes: {estadisticas?.expedientesPendientes ?? 0}
                    </span>
                </div>
                <div className="container2">
                    <span className="actividad-expedientesfinalizados">
                        Expedientes finalizados: {estadisticas?.expedientesFinalizados ?? 0}
                    </span>
                    <span className="actividad-totaltramitesregistrados">
                        Tramites registrados: {estadisticas?.totalTramites ?? 0}
                    </span>
                </div>
            </div>

            <div className="actividad-ancha-sistema">
                <span>
                    Usuarios que interactuaron: {estadisticas?.usuariosQueInteractuaron ?? 0}
                </span>
            </div>
        </section>
        )}

        
    </>
    );
}

export default Dashboard;
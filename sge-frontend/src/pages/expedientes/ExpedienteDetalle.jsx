
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, Fragment } from "react";

import {
    obtenerExpedientePorId,
    eliminarExpediente
} from "../../services/expedienteService";

import {
    obtenerTramites,
    agregarTramite
} from "../../services/tramiteService";

import useFetch from "../../hooks/useFetch";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Notificacion from "../../components/Notificacion";

import "./ExpedienteDetalle.css";
import { ESTADOS, ETIQUETAS_ESTADO } from "../../utils/estados";

// Traducción de las etiquetas para mostrarlas en pantalla.
const ETIQUETAS_TRAMITE = {
    EscritoPresentado: "Escrito presentado",
    PaseAEstudio: "Pase a estudio",
    Despacho: "Despacho",
    Resolucion: "Resolución",
    Notificacion: "Notificación",
    PaseAlArchivo: "Pase al archivo"
};

function ExpedienteDetalle() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [contenido, setContenido] = useState("");
    const [etiqueta, setEtiqueta] = useState("");
    const [tramites, setTramites] = useState([]);

    const [expedienteActual, setExpedienteActual] = useState(null);

    const [mensajeTramite, setMensajeTramite] = useState(null);
    const [mensajeEliminar, setMensajeEliminar] = useState(null);

    const estados = ESTADOS;

    const {
        data: expediente,
        loading,
        error
    } = useFetch(() => obtenerExpedientePorId(id), [id]);

    const {
        data: tramitesData
    } = useFetch(() => obtenerTramites(id), [id]);

    // Cargar el expediente inicialmente.
    useEffect(() => {
        if (expediente) {
            setExpedienteActual(expediente);
        }
    }, [expediente]);

    // Cargar los trámites inicialmente.
    useEffect(() => {
        if (tramitesData) {
            setTramites(tramitesData.tramites ?? []);
        }
    }, [tramitesData]);

    // Agregar un nuevo trámite.
    async function handleAgregarTramite() {

        setMensajeTramite(null);

        if (!contenido.trim()) {
            setMensajeTramite({
                tipo: "error",
                texto: "El contenido del trámite no puede estar vacío."
            });
            return;
        }

        try {

            const etiquetaSeleccionada = etiqueta || "EscritoPresentado";

            // Enviar el nuevo trámite al backend.
            await agregarTramite(
                id,
                contenido,
                etiquetaSeleccionada
            );

            // Limpiar los campos.
            setContenido("");
            setEtiqueta("");

            // Volver a consultar los trámites.
            const tramitesActualizados = await obtenerTramites(id);

            setTramites(tramitesActualizados.tramites ?? []);

            // Volver a consultar el expediente.
            // El backend ya habrá actualizado su estado.
            const expedienteActualizado = await obtenerExpedientePorId(id);

            setExpedienteActual(expedienteActualizado);

            setMensajeTramite({
                tipo: "success",
                texto: `Trámite agregado con la etiqueta ${
                    ETIQUETAS_TRAMITE[etiquetaSeleccionada]
                }.`
            });

        } catch (error) {

            setMensajeTramite({
                tipo: "error",
                texto: error.message
            });

        }
    }

    function handleVerTramite(idTramite) {
        navigate(`/tramites/${idTramite}`);
    }

    function handleModificarExpediente() {
        navigate(`/expedientes/${id}/modificar`);
    }

    async function handleEliminarExpediente() {

        const confirmar = window.confirm(
            "¿Estás seguro de eliminar el expediente?"
        );

        if (!confirmar) return;

        setMensajeEliminar(null);

        try {

            await eliminarExpediente(id);
            navigate("/expedientes");

        } catch (error) {

            setMensajeEliminar({
                tipo: "error",
                texto: error.message
            });

        }
    }

    if (loading) return <p>Cargando...</p>;

    if (error) {
        return (
            <Notificacion
                mensaje={{ tipo: "error", texto: error }}
            />
        );
    }

    if (!expedienteActual) return <p>Cargando expediente...</p>;

    // Estado actualizado del expediente.
    const estadoActual = estados.indexOf(expedienteActual.estado);

    return (
        <>
            <div className="expediente-detalle">

                <h1>Detalle del Expediente</h1>

                <div className="detalle-superior">

                    <div className="container-expediente">

                        <p>
                            <strong>Carátula: </strong>
                            {expedienteActual.caratula}
                        </p>

                        <p>
                            <strong>Estado: </strong>

                            <span className={`badge badge-${expedienteActual.estado}`}>
                                {ETIQUETAS_ESTADO[expedienteActual.estado]
                                    ?? expedienteActual.estado}
                            </span>
                        </p>

                        <p>
                            <strong>Fecha de creación: </strong>
                            {new Date(
                                expedienteActual.fechaCreacion
                            ).toLocaleDateString()}
                        </p>

                        <p>
                            <strong>Última modificación: </strong>
                            {new Date(
                                expedienteActual.fechaUltimaModificacion
                            ).toLocaleDateString()}
                        </p>

                    </div>

                    <div className="estado-expediente">

                        <h2>Estado del expediente</h2>

                        <div className="timeline">

                            {estados.map((estado, index) => (

                                <Fragment key={estado}>

                                    <div
                                        className={`timeline-item ${
                                            index <= estadoActual
                                                ? "activo"
                                                : ""
                                        }`}
                                    >

                                        <div className="timeline-dot"></div>

                                        <span>
                                            {ETIQUETAS_ESTADO[estado]}
                                        </span>

                                    </div>

                                    {index < estados.length - 1 && (

                                        <div
                                            className={`timeline-line ${
                                                index < estadoActual
                                                    ? "linea-activa"
                                                    : ""
                                            }`}
                                        ></div>

                                    )}

                                </Fragment>

                            ))}

                        </div>

                    </div>

                </div>

                <div className="acciones-expediente">

                    <Button
                        className="btn-secondary"
                        texto="Modificar"
                        onClick={handleModificarExpediente}
                    />

                    <Button
                        className="btn-danger"
                        texto="Eliminar"
                        onClick={handleEliminarExpediente}
                    />

                </div>

                <Notificacion mensaje={mensajeEliminar} />

                {/* LISTADO DE TRÁMITES */}

                <div className="tramites-container">

                    <h2>Trámites</h2>

                    {tramites.length === 0 ? (

                        <p>
                            Este expediente no tiene trámites.
                        </p>

                    ) : (

                        <table>

                            <thead>
                                <tr>
                                    <th>Etiqueta</th>
                                    <th>Contenido</th>
                                    <th>Fecha de creación</th>
                                    <th>Última modificación</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>

                                {tramites.map(t => (

                                    <tr key={t.id}>

                                        <td>
                                            {ETIQUETAS_TRAMITE[t.etiqueta]
                                                ?? t.etiqueta}
                                        </td>

                                        <td>
                                            {t.contenido.texto}
                                        </td>

                                        <td>
                                            {new Date(
                                                t.fechaCreacion
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>
                                            {new Date(
                                                t.fechaUltimaModificacion
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>
                                            <Button
                                                texto="Ver"
                                                onClick={() => handleVerTramite(t.id)}
                                            />
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    )}

                </div>

                {/* FORMULARIO PARA AGREGAR TRÁMITES */}

                <div className="inputs">

                    <h2>Etiqueta</h2>

                    <select
                        value={etiqueta}
                        onChange={(e) => setEtiqueta(e.target.value)}
                    >

                        <option value="">
                            Seleccionar etiqueta (predeterminada: Escrito presentado)
                        </option>

                        <option value="EscritoPresentado">
                            Escrito presentado
                        </option>

                        <option value="PaseAEstudio">
                            Pase a estudio
                        </option>

                        <option value="Despacho">
                            Despacho
                        </option>

                        <option value="Resolucion">
                            Resolución
                        </option>

                        <option value="Notificacion">
                            Notificación
                        </option>

                        <option value="PaseAlArchivo">
                            Pase al archivo
                        </option>

                    </select>

                    <h2>Contenido</h2>

                    <Input
                        className="input"
                        value={contenido}
                        onChange={(e) => setContenido(e.target.value)}
                    />

                    <Notificacion mensaje={mensajeTramite} />

                    <Button
                        texto="Agregar trámite"
                        onClick={handleAgregarTramite}
                    />

                </div>

            </div>
        </>
    );
}

export default ExpedienteDetalle;

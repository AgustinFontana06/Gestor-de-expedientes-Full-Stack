import Button from "../../components/Button";
import Input from "../../components/Input";
import Notificacion from "../../components/Notificacion";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { eliminarUsuario } from "../../services/usuarioService";
import { agregarPermisos, eliminarPermisos } from "../../services/usuarioService";
import { obtenerUsuarioPorId } from "../../services/usuarioService";
import "./UsuarioDetalle.css";

function UsuarioDetalle(){

    const {id} = useParams();

    const [permisosAgregar, setPermisosAgregar] = useState([]);
    const [permisosEliminar, setPermisosEliminar] = useState([]);
    const [usuario, setUsuario] = useState(null);
    const [mensajeGeneral, setMensajeGeneral] = useState(null);
    const [mensajeAgregar, setMensajeAgregar] = useState(null);
    const [mensajeEliminar, setMensajeEliminar] = useState(null);
    const navigate = useNavigate();

    const listaPermisos = [
        "ExpedienteAlta",
        "ExpedienteBaja",
        "ExpedienteModificacion",
        "TramiteAlta",
        "TramiteBaja",
        "TramiteModificacion"
    ];

    //esta funcion configura la funcionalidad general de los checboxes
    function handleCheckboxChange(permiso, tipo) {
        if ( tipo === "agregar"){
            setMensajeAgregar(null);
            if(permisosAgregar.includes(permiso)){
                setPermisosAgregar(permisosAgregar.filter(p => p !== permiso));
            } else {
                setPermisosAgregar([...permisosAgregar, permiso]);
            }
        } else {
            setMensajeEliminar(null);
            if (permisosEliminar.includes(permiso)){
                setPermisosEliminar(permisosEliminar.filter(p => p !== permiso));
            } else {
                setPermisosEliminar([...permisosEliminar, permiso]);
            }
        }
    }

    async function handleAgregarPermisos(){
        setMensajeAgregar(null);
        if(permisosAgregar.length === 0){
            setMensajeAgregar({ tipo: "error", texto: "Selecciona al menos un permiso para agregar." });
            return;
        }

        try{
            await agregarPermisos(id, permisosAgregar);
            setUsuario(usuarioActual => ({
                ...usuarioActual,
                permisos: [...new Set([...(usuarioActual.permisos ?? []), ...permisosAgregar])]
            }));
            setPermisosAgregar([]);
            setMensajeAgregar({ tipo: "success", texto: "Permisos agregados correctamente." });
        } catch (error){
            setMensajeAgregar({ tipo: "error", texto: error.message });
        }
    }

    async function handleEliminarPermisos(){
        setMensajeEliminar(null);
        if(permisosEliminar.length === 0){
            setMensajeEliminar({ tipo: "error", texto: "Selecciona al menos un permiso para eliminar." });
            return;
        }

        try{
            await eliminarPermisos(id, permisosEliminar);
            setUsuario(usuarioActual => ({
                ...usuarioActual,
                permisos: (usuarioActual.permisos ?? []).filter(
                    permiso => !permisosEliminar.includes(permiso)
                )
            }));
            setPermisosEliminar([]);
            setMensajeEliminar({ tipo: "success", texto: "Permisos eliminados correctamente." });
        } catch (error){
            setMensajeEliminar({ tipo: "error", texto: error.message });
        }
    }

    async function handleEliminarUsuario(id){
        const confirmar = window.confirm(
            "Estas seguro de eliminar el usuario?"
        );
        
        if(!confirmar){
            return;
        }
        
        setMensajeGeneral(null);
        try{
            await eliminarUsuario(id);
            navigate("/usuarios");
        } catch (error) {
            setMensajeGeneral({ tipo: "error", texto: error.message });
        }
    }


    useEffect(() => {
        async function cargarUsuario() {
            try {
                const response = await obtenerUsuarioPorId(id);
                console.log(response);
                setUsuario(response);
            } catch (error) {
                setMensajeGeneral({ tipo: "error", texto: error.message });
            }
        }

        cargarUsuario();
    }, [id]);

    if(!usuario) {
        return (
            <>
                {mensajeGeneral ? <Notificacion mensaje={mensajeGeneral} /> : <p>Cargando usuario...</p>}
            </>
        );
    }

    return(
        <>
            <div className="usuario-container">
                <h1>Detalle del usuario</h1>
                <div className="usuario-info">
                    <p><strong>Nombre:</strong> {usuario.nombre}</p>
                    <p><strong>Email:</strong> {usuario.email}</p>
                    <p><strong>Administrador:</strong> {usuario.esAdministrador ? "Sí" : "No"}</p>
                    <p><strong>Permisos actuales:</strong> {usuario.permisos?.join(", ") || "Ninguno"}</p>
                </div>

                <Button texto="Eliminar usuario" onClick={() => handleEliminarUsuario(id)}></Button>
                <Notificacion mensaje={mensajeGeneral} />

                <div className="agregar-permisos">
                    <h3>Agregar permisos</h3>
                    {listaPermisos.map(permiso => (
                        <div key={`agregar-${permiso}`}>
                            <label>
                                <Input type="checkbox" checked = {permisosAgregar.includes(permiso)} onChange={() => handleCheckboxChange(permiso, "agregar")}/>
                                {permiso}
                            </label>
                        </div>
                    ))}
                    <Notificacion mensaje={mensajeAgregar} />
                    <Button texto="agregar permisos" onClick={handleAgregarPermisos}></Button>
                </div>

                <div className="eliminar-permisos">
                    <h3>Eliminar permisos</h3>
                    {listaPermisos.map(permiso => (
                        <div key={`eliminar-${permiso}`}>
                            <label>
                                <Input type="checkbox" checked = {permisosEliminar.includes(permiso)} onChange={() => handleCheckboxChange(permiso, "eliminar")}/>
                                {permiso}
                            </label>
                        </div>
                    ))}
                    <Notificacion mensaje={mensajeEliminar} />
                    <Button texto="eliminar permisos" onClick={handleEliminarPermisos}></Button>
                </div>

            
            </div>
        </>
    );
}

export default UsuarioDetalle;
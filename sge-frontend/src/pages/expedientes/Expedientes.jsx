import { useEffect, useState } from "react";
import { obtenerExpedientes } from "../../services/expedienteService";
import { useNavigate } from "react-router-dom";
import { agregarExpediente } from "../../services/expedienteService";
import useFetch from "../../hooks/useFetch";
import  Button  from "../../components/Button";
import Input from "../../components/Input";
import Notificacion from "../../components/Notificacion";
import "./Expedientes.css";
import { ETIQUETAS_ESTADO } from "../../utils/estados";

function Expedientes() {
    const navigate = useNavigate();
    const[caratula, setCaratula] = useState("");
    const {data, loading, error} = useFetch(obtenerExpedientes);
    const[expedientes, setExpedientes] = useState([]);
    const[mensaje, setMensaje] = useState(null);

    useEffect(() => {
        if(data?.expedientes) {
            setExpedientes(data.expedientes);
        }
    }, [data]);

    async function handleAgregarExpediente(){
        setMensaje(null);
        try{
            await agregarExpediente(caratula);  
            const respuesta = await obtenerExpedientes();
            setExpedientes(respuesta.expedientes);
            setCaratula("");
            setMensaje({ tipo: "success", texto: "Expediente agregado correctamente." });
        }
        catch(error){
            setMensaje({ tipo: "error", texto: error.message });
        }
    }

    function handleVerExpediente(id){
        navigate(`/expedientes/${id}`);
    }

    if (loading) return <p>Cargando...</p>;
    if (error) return <Notificacion mensaje={{ tipo: "error", texto: error }} />;

    return(
        <>
            <h1>Expedientes</h1>
            <table>
            <thead>
                <tr>
                    <th>Carátula</th>
                    <th>Estado</th>
                    <th>Fecha creación</th>
                    <th>Última modificación</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody>
                {expedientes.map(expediente => (
                    <tr key={expediente.id}>
                        <td>
                            {expediente.caratula}
                        </td>
                        <td>
                            <span className={`badge badge-${expediente.estado}`}>
                                {ETIQUETAS_ESTADO[expediente.estado] ?? expediente.estado}
                            </span>
                        </td>
                        <td>
                            {new Date(expediente.fechaCreacion).toLocaleDateString()}
                        </td>
                        <td>
                            {new Date(expediente.fechaUltimaModificacion).toLocaleDateString()}
                        </td>
                        <td>
                            <button onClick={() => handleVerExpediente(expediente.id)}>Ver</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        <div className="inputs">
            <h2>Caratula</h2><Input className="input" value={caratula} onChange={(e) => setCaratula(e.target.value)}></Input>        </div>
            <Notificacion mensaje={mensaje} />
            <Button className="agregar-expediente" texto="Agregar Expediente" onClick={handleAgregarExpediente}></Button>
        </>
    )
}

export default Expedientes;
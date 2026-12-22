import Button from "../../components/Button";
import Input from "../../components/Input"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Notificacion from "../../components/Notificacion";
import { modificarDatos }from "../../services/usuarioService";
import { obtenerMisDatos } from "../../services/usuarioService"
import { enviarOpinion } from "../../services/opinionService";
import "./MiPerfil.css";

function MiPerfil(){
    const navigate = useNavigate();
    const[usuario, setUsuario] = useState(null);
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const[opinion, setOpinion] = useState("");
    const[mensajeDatos, setMensajeDatos] = useState(null);
    const[mensajeOpinion, setMensajeOpinion] = useState(null);
    const[mensajeCarga, setMensajeCarga] = useState(null);

    async function handleEnviarOpinion(e){
        e.preventDefault();
        setMensajeOpinion(null);
        try{
            await enviarOpinion(opinion);
            setOpinion("");
            setMensajeOpinion({ tipo: "success", texto: "Opinión enviada correctamente." });
        } catch (error) {
            setMensajeOpinion({ tipo: "error", texto: error.message });
        }
    }

    async function handleModificarDatos(){
        setMensajeDatos(null);
        try{
            if(!name.trim() || !email.trim() || !password.trim()){
                setMensajeDatos({
                    tipo: "error",
                    texto: "todos los campos son obligatorios"
                });
                return;
            }
            await modificarDatos(name, email, password);
            setPassword("");
            setMensajeDatos({ tipo: "success", texto: "Tus datos se actualizaron correctamente." });
        } catch (error){
            setMensajeDatos({ tipo: "error", texto: error.message });
        }
    }

    function handleLogOut(){
        localStorage.removeItem("token");
        localStorage.removeItem("nombre");
        navigate("/login");
    }

    useEffect(() => {
        async function cargarDatos(){
            try {
                const response = await obtenerMisDatos();
                console.log(response);
                setUsuario(response);
                setName(response.nombre);
                setEmail(response.email);
            } catch (error) {
                setMensajeCarga({ tipo: "error", texto: error.message });
            }
        }

        cargarDatos();
    }, []);

    if (!usuario) {
        return mensajeCarga
            ? <Notificacion mensaje={mensajeCarga} />
            : <p>Cargando perfil...</p>;
    }

    return(
        <>
        <div className="divisor">
            <div className="modificardatos">
                <h2>Mi perfil</h2>
                <p><strong>Permisos:</strong> {usuario.permisos?.join(", ") || "Ninguno"}</p>
                <Input value={name} onChange={(e) => setName(e.target.value)} type = "name" placeholder = "name"></Input>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type = "email" placeholder = "email"></Input>
                <Input value={password} onChange={(e) => setPassword(e.target.value)} type = "password" placeholder = "password"></Input>
                <Notificacion mensaje={mensajeDatos} />
                <Button texto="modificar datos" onClick={() => handleModificarDatos()}></Button>
            </div>
            <div className="log-out">
                <Button texto="log out" onClick={() => handleLogOut()}></Button>
            </div>

            <div className="enviarFormulario">
                <h3>Dejanos tu opinión!</h3>

                <form onSubmit={handleEnviarOpinion}>
                    <textarea
                        value={opinion}
                        onChange={(e) => setOpinion(e.target.value)}
                        placeholder="Escribí tu opinión aquí..."
                        required
                    />

                    <Notificacion mensaje={mensajeOpinion} />
                    <Button texto="Enviar opinión" type="submit" />
                </form>
            </div>
        </div>
        </>
    );
}

export default MiPerfil;
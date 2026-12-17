import Button from "../../components/Button";
import Input from "../../components/Input"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { modificarDatos }from "../../services/usuarioService";
import { obtenerMisDatos } from "../../services/usuarioService"
import "./MiPerfil.css";

function MiPerfil(){
    const navigate = useNavigate();
    const[usuario, setUsuario] = useState(null);
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    async function handleModificarDatos(){
        try{
            await modificarDatos(name, email, password);
        } catch (error){
            alert(error.message);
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
                alert(error.message);
            }
        }

        cargarDatos();
    }, []);

    if (!usuario) return <p>Cargando perfil...</p>;

    return(
        <>
            <div className="modificardatos">
                <h2>Mi perfil</h2>
                <p><strong>Permisos:</strong> {usuario.permisos?.join(", ") || "Ninguno"}</p>
                <Input value={name} onChange={(e) => setName(e.target.value)} type = "name" placeholder = "name"></Input>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type = "email" placeholder = "email"></Input>
                <Input value={password} onChange={(e) => setPassword(e.target.value)} type = "password" placeholder = "password"></Input>
                <Button texto="modificar datos" onClick={() => handleModificarDatos()}></Button>
            </div>
            <div className="log-out">
                <Button texto="log out" onClick={() => handleLogOut()}></Button>
            </div>
        </>
    );
}

export default MiPerfil;
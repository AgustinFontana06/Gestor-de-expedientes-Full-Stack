//archivo necesario para q ningun intruso entre al dashboard sin haberse autenticado
import { jwtDecode } from "jwt-decode";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const token = localStorage.getItem("token");

    if(!token){
        return <Navigate to="/login" replace /> //replace evita que pueda volver a las paginas privadas  con el boton de atras
    }
    
    try {
        const { exp } = jwtDecode(token);
        if (Date.now() >= exp * 1000){
            localStorage.removeItem("token");
            localStorage.removeItem("nombre");
            return <Navigate to="/login" replace />
        }
    } catch {
        return <Navigate to="/login" replace />
    }
    return children;
}

export default ProtectedRoute;
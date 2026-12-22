import { useEffect, useState } from "react";
import "./darkLight.css";

function DarkLight(){
    const [tema, setTema] = useState(
        () => localStorage.getItem("sge-tema") === "oscuro" ? "oscuro" : "claro"
    );

    useEffect(() => {
        document.documentElement.dataset.tema = tema;
        localStorage.setItem("sge-tema", tema);
    }, [tema]);

    function alternarTema() {
        setTema(temaActual => temaActual === "claro" ? "oscuro" : "claro");
    }

    return (
        <button
            className="cambiar-tema"
            type="button"
            onClick={alternarTema}
            aria-label={`Cambiar a tema ${tema === "claro" ? "oscuro" : "claro"}`}
            title={`Cambiar a tema ${tema === "claro" ? "oscuro" : "claro"}`}
        >
            <span aria-hidden="true">{tema === "claro" ? "☾" : "☀"}</span>
            <span>{tema === "claro" ? "Oscuro" : "Claro"}</span>
        </button>
    );
}

export default DarkLight;
function Notificacion({ mensaje }) {
    if (!mensaje) {
        return null;
    }

    return (
        <div
            className={`notificacion ${mensaje.tipo}`}
            role={mensaje.tipo === "error" ? "alert" : "status"}
        >
            {mensaje.texto}
        </div>
    );
}

export default Notificacion;

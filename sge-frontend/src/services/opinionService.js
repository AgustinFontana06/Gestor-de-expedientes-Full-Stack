import { apiFetch } from "./api";

export async function enviarOpinion(texto) {
    const response = await apiFetch(
        "/opiniones/enviar",
        {
            method: "POST",
            body: JSON.stringify({
                texto: texto
            }),
        },
        true
    );

    const data = await response.json();

    if(!response.ok){
        throw new Error(data.detail ?? data.mensaje ?? "No se pudo enviar la opinión.");
    }

    return data;
}
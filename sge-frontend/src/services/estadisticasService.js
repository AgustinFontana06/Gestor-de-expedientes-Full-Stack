import { apiFetch } from "./api";

export async function obtenerEstadisticasDashboard() {
    const response = await apiFetch(
        "/estadisticas/dashboard",
        { method: "GET" },
        true
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "No se pudieron obtener las estadisticas");
    }

    return data;
}

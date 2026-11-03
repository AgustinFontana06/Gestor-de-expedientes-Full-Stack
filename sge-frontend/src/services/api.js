//guardar url de la api
export const API_URL = "http://localhost:5049";

//configuracion de las peticiones, se envia el endpoint, las configuraciones y si requiere token o no
export async function apiFetch(endpoint, options = {}, requiereToken = false) {

    //el header es la configuracion del fetch que realiza cuando busca la peticion
    const headers = {
        "Content-Type": "application/json",
        //...options desempaqueta lo que esta dentro del objeto options para meterlo dentro de headers
        ...options.headers
    };

    //si requiere token lo busca del localStorage y lo agrega al authorization
    if (requiereToken) {
        const token = localStorage.getItem("token");

        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`,{
        ...options,
        headers
    });

    if(response.status === 401){
        localStorage.removeItem("token");
        localStorage.removeItem("nombre");
        window.location.href = "/login";
        return;
    }

    return response;
}
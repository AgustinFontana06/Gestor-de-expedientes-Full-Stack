// src/hooks/useFetch.js
import { useState, useEffect } from "react";

// hooks/useFetch.js
function useFetch(fetchFn, deps = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function ejecutar() {
            try {
                const resultado = await fetchFn();
                setData(resultado);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        ejecutar();
    }, deps); // deps permite pasarle dependencias como [id]

    return { data, loading, error };
}

export default useFetch;
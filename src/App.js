import { useEffect, useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("Cargando...");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://1i5sj4yfsg.execute-api.us-east-2.amazonaws.com/prod/prod");

        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }

        const text = await res.text();
        const data = JSON.parse(text);

        setMensaje(data);

      } catch (err) {
        console.error(err);
        setError("Error al conectar con PROD");
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Entorno PROD</h1>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <h2>{mensaje}</h2>
      )}
    </div>
  );
}

export default App;
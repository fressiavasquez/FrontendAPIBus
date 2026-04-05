import { useEffect, useState } from "react";
import "./App.css";

interface Bus {
  idbus: number;
  numeroBus: string;
  placa: string;
  marca: string;
  activo: boolean;
}

function App() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [page, setPage] = useState(0);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!token) return;

    fetch(`http://localhost:8080/bus?page=${page}&size=5`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("No autorizado");
        return res.json();
      })
      .then((data) => {
        setBuses(data.content || data);
      })
      .catch((err) => console.error(err));
  }, [page, token]);

  const verBus = (id: number) => {
    if (!token) return;

    fetch(`http://localhost:8080/bus/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((bus) => {
        alert(
          `Bus:
ID: ${bus.idbus}
Número: ${bus.numeroBus}
Placa: ${bus.placa}
Marca: ${bus.marca}`
        );
      });
  };

  const login = () => {
    if (username.trim() === "" || password.trim() === "") {
      alert("Credenciales incorrectas, vuelve a intentarlo");
      return;
    }

    fetch("http://localhost:8080/loginbus", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!data.jwttoken) throw new Error();

        localStorage.setItem("token", data.jwttoken);
        setToken(data.jwttoken);
      })
      .catch(() => {
        alert("Credenciales incorrectas, vuelve a intentarlo");
      });
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUsername("");
    setPassword("");
  };

  if (!token) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2>🚌 CIVA</h2>
          <h3>Ingresa tus datos</h3>

          <input
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={login}>Ingresar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <button className="logout" onClick={cerrarSesion}>
        Cerrar sesión
      </button>

      <h1>🚌 Lista de Buses</h1>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Número</th>
              <th>Placa</th>
              <th>Marca</th>
              <th>Activo</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {buses.map((bus) => (
              <tr key={bus.idbus}>
                <td>{bus.idbus}</td>
                <td>{bus.numeroBus}</td>
                <td>{bus.placa}</td>
                <td>{bus.marca}</td>
                <td>{bus.activo ? "✔️" : "❌"}</td>
                <td>
                  <button
                    className="action-btn"
                    onClick={() => verBus(bus.idbus)}
                  >
                    Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 0}>
          ← Anterior
        </button>

        <span>Página {page + 1}</span>

        <button onClick={() => setPage(page + 1)}>
          Siguiente →
        </button>
      </div>
    </div>
  );
}

export default App;
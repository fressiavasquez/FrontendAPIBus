import { useState } from "react";

interface Props {
  setToken: (token: string) => void;
}

export default function Login({ setToken }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await fetch("http://localhost:8080/loginbus", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    const token = data.jwttoken || data.token;

    if (!token) {
      alert("Credenciales incorrectas");
      return;
    }

    localStorage.setItem("token", token);
    setToken(token);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🚌 CIVA Login</h2>

        <input
          type="text"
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
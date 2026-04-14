import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import NavBar from "../NavBar/NavBar";

export default function Login() {
  const navigate = useNavigate();

  const [datos, setDatos] = useState({
    correo: "",
    contraseña: "",
  });

  const handleChange = (e) => {
    setDatos({
      ...datos,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const reponse = await fetch("http://127.0.0.1:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });
    const resultado = await reponse.json();

    if (resultado.mesaje === "login exitoso") {
      navigate("/");
    } else {
      alert("correo o contraseña incorrectos");
    }
  };
  return (
    <>
      <NavBar />
      <div className="login-container">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Iniciar sesión</h2>

          <input
            name="correo"
            type="email"
            placeholder="Tu correo"
            onChange={handleChange}
          />

          <input
            name="contraseña"
            type="password"
            placeholder="Tu contraseña"
            onChange={handleChange}
          />

          <button type="submit">Entrar</button>
        </form>
      </div>
    </>
  );
}

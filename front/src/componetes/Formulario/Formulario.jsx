import React, { useState } from "react";
import NavBar from "../NavBar/NavBar";
import "./formulario.css";

export default function Formulario() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [fecha_nacimiento, setFechaNacimiento] = useState("");

  const handlesubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://127.0.0.1:5000/post_formulario", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre: nombre,
        apellido: apellido,
        correo: correo,
        contraseña: contraseña,
        fecha_nacimiento: fecha_nacimiento,
      }),
    });
    const data = await res.json();
    console.log(data);
  };

  return (
    <>
      <NavBar />

      <div className="form-container">
        <form className="form-card" onSubmit={handlesubmit}>
          <h2>Crear cuenta</h2>

          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            type="text"
            placeholder="Apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />

          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
          />

          <input
            type="date"
            value={fecha_nacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
          />

          <button type="submit">Enviar</button>
        </form>
      </div>
    </>
  );
}

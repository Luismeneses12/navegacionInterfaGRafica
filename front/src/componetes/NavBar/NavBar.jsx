import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h3 className="logo">Mi API</h3>

      <div className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/formulario" onClick={() => setOpen(false)}>Formulario</Link>
        <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
      </div>

      {/* Botón hamburguesa */}
      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </nav>
  );
}
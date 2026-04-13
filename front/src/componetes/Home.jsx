import { Link } from "react-router-dom";

export default function Home() {
    return (
        <>
        <h1>Bienvenido a la página de inicio</h1>
        <p>selecione una opción</p>
        <Link to="/formulario">Formulario</Link>
        <Link to="/login">Login</Link>
        
        </>
    )
}
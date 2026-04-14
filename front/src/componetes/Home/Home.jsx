import NavBar from "../NavBar/NavBar";
import "./home.css";

export default function Home() {
  return (
    <>
    <NavBar />
    <div className="home-container">
      <div className="home-card">
        <h1>Bienvenido a mi API 🚀</h1>
        <p>
          Esta aplicación te permite registrar usuarios, iniciar sesión
          y consumir datos desde una API.
        </p>
      </div>
    </div>
    </>
  );
}

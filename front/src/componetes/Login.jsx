import { useState } from "react"
import { useNavigate } from "react-router-dom"


export default function Login() {
    
    const navigate = useNavigate()

    const [datos, setDatos] = useState({
        correo: '',
        contraseña: ''
    })

    const handleChange = (e)=>{
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
    
        const reponse = await fetch('http://127.0.0.1:5000/login',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        })
        const resultado = await reponse.json()
        if (resultado.success) {
        // 👇 guardamos sesión
        localStorage.setItem("auth", "true");

        // 👇 redirige al dashboard
        navigate("/dashboard");
        alert('Bienvenido')
    }
        else{
        alert('correo o contraseña incorrectos')
        }
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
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
        </>
    )
}
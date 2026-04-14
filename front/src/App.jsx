import './App.css'
import { useEffect, useState } from 'react' 
import Formulario from './componetes/Formulario/Formulario'
import Login from './componetes/Login/Login'
import Home from './componetes/Home/Home'
import { Routes, Route } from 'react-router-dom'
function App() {

  return (
    <>
    <div className="app">
      
      <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/formulario" element={<Formulario />} />
      <Route path="/login" element={<Login />} />
      </Routes>
    </div>
    </>
  )
}

export default App

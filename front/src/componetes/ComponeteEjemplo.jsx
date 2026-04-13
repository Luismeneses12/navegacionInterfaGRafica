import React, { useState, useEffect } from 'react'

export default function ComponeteEjemplo(){
const [id , setId] = useState('')
const [username, setUsername] = useState('')
const [password, setPassword] = useState('')
const [data, setData] = useState([])


const handleSubmit = async (e) => {
  e.preventDefault()
  const res = await fetch('http://127.0.0.1:5000/post_user', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ id: id,    
                  username: username,
                  password: password })
  })
  const data = await res.json()
  console.log(data)
} 

 useEffect(()=>{
  
  fetch('http://127.0.0.1:5000/getUsuario')
        .then((Response) => Response.json())
        .then((data) => setData(data))
 },[])

 

  return (
    <>
    <div className="App">
      <h1>Registro de Usuario</h1>
      <form onSubmit={handleSubmit}>
        <input type="number" 
          placeholder="ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <input 
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input 
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Registrar</button>
      </form>
    </div>
    <div>
      <h2>lista de usurairos </h2>      
      <ul>
        {data?.map ((user) => (<li key={user.id}>{user.username}- {user.password}</li>))}
      </ul>
    </div>     
    </>
  )
}
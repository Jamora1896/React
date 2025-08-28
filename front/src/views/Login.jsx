
import "./Login.css"
import { alertaGeneral } from "../utils/alertas";
import { useState, useEffect } from "react";
let URI = "http://localhost:3100/usuarios";

const Login = () => {
  const [getEmail, setEmail] = useState("");
  const [getPassword, setPassword] = useState ("");
  const [getUsuarios, setUsuarios] = useState ([])


  function listarUsuarios(){
    fetch(URI).then((response)=> response.json())
    .then((data)=> console.log(data));
  }
  useEffect(()=>{listarUsuarios();
console.log(getUsuarios)},[]);


  function iniciarSesion(){
    if (getPassword == 12345 && getEmail== "admin@gmail.com"){
      alertaGeneral("Bienvenido", "Será redireccionado", "Sucess");
    }else{
alertaGeneral("Error","Credenciales Incorrectas", "Error");
  
    }
  }
  return (
    <form class="form">
       <p class="form-title">Sign in to your account</p>
        <div class="input-container">
          <input onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="Enter email"/>
          <span>
          </span>
      </div>
      <div class="input-container">
          <input onChange={(e)=> setPassword(e.target.value)} type="password" placeholder="Enter password"/>
        </div>
         <button onClick={iniciarSesion} type="button" class="submit">
        Sign in
      </button>

      <p class="signup-link">
        No account?
        <a href="">Sign up</a>
      </p>
   </form>

  )
}
export default Login


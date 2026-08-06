import React, { useState } from "react";
import "../styles/login.css";
import { FaUser, FaLock, FaHome } from "react-icons/fa";
import api from "../services/api";

function Login({ login }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = async (e) => {

    e.preventDefault();

    try {
console.log({
  email: email,
  password: password
});
      const respuesta = await api.post("/auth/login", {
        email: email,
        password: password
      });


      localStorage.setItem(
        "token",
        respuesta.data.access_token
      );


      setError("");

      alert("Login correcto");


      login({
        email: email
      });


   } catch (error) {
  console.log(error);
  console.log(error.response);

  alert(JSON.stringify(error.response?.data));

  setError("Usuario o contraseña incorrectos.");
}

};

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="logo">
          <FaHome size={55} />
        </div>

        <h1>DecorHogar</h1>

        <p>Sistema de Gestión de Inventario</p>

        <form onSubmit={iniciarSesion}>

          <div className="input-group">
            <FaUser />
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaLock />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">
            Iniciar Sesión
          </button>

        </form>

        {error && <span className="error">{error}</span>}

        

      </div>
    </div>
  );
}

export default Login;
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./routes/PrivateRoute";

function App() {

  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");

    if (token) {
      return {
        email: "Usuario"
      };
    }

    return null;
  });

  const login = (usuario) => {

    setUser(usuario);

  };

  const cerrarSesion = () => {

    localStorage.removeItem("token");

    setUser(null);

  };

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            user
              ? <Navigate to="/dashboard" />
              : <Login login={login} />
          }
        />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>

              <Dashboard
                usuario={user}
                cerrarSesion={cerrarSesion}
              />

            </PrivateRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
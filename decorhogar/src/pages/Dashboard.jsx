import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

import {
  FaHome,
  FaBoxOpen,
  FaTags,
  FaTruck,
  FaChartBar,
  FaSignOutAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import ProductManager from "../components/ProductManager";
import CategoryManager from "../components/CategoryManager";
import SupplierManager from "../components/SupplierManager";
import Reports from "../components/Reports";

function Dashboard({ usuario, cerrarSesion }) {

  const [pagina, setPagina] = useState("dashboard");
  const [productos, setProductos] = useState([]);

useEffect(() => {
  const datos = JSON.parse(
    localStorage.getItem("productosDecorHogar")
  ) || [];

  setProductos(datos);
}, [pagina]);

const totalProductos = productos.length;

const totalStock = productos.reduce(
  (total, producto) => total + Number(producto.stock),
  0
);

const valorInventario = productos.reduce(
  (total, producto) =>
    total + Number(producto.precio) * Number(producto.stock),
  0
);

const categorias = [
  ...new Set(productos.map((p) => p.categoria))
].length;

const proveedores = [
  ...new Set(productos.map((p) => p.proveedor))
].length;


  const fechaActual = new Date().toLocaleDateString("es-DO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });


  return (

    <div className="dashboard">


      {/* MENU LATERAL */}

      <aside className="sidebar">

        <h2>
          🏠 DecorHogar
        </h2>


        <ul>


          <li onClick={() => setPagina("dashboard")}>
            <FaHome />
            Dashboard
          </li>


          <li onClick={() => setPagina("productos")}>
            <FaBoxOpen />
            Productos
          </li>


          <li onClick={() => setPagina("categorias")}>
            <FaTags />
            Categorías
          </li>


          <li onClick={() => setPagina("proveedores")}>
            <FaTruck />
            Proveedores
          </li>


          <li onClick={() => setPagina("reportes")}>
            <FaChartBar />
            Reportes
          </li>


          <li onClick={cerrarSesion}>
            <FaSignOutAlt />
            Cerrar sesión
          </li>


        </ul>


      </aside>



      {/* CONTENIDO PRINCIPAL */}


      <main className="contenido">



        {pagina === "dashboard" && (


          <div className="inicio">


            <div className="header-dashboard">


              <div>

                <h1>
                  Bienvenido, {usuario.nombre} 👋
                </h1>


                <p>
                  Sistema de Gestión de Inventario
                  <br />
                  DecorHogar
                </p>

              </div>



              <div className="fecha">

                <FaCalendarAlt />

                <span>
                  {fechaActual}
                </span>

              </div>



            </div>




          <div className="cards">

  <div className="card">
    <h3>Total Productos</h3>
    <strong>{totalProductos}</strong>
    <p>Productos registrados</p>
  </div>

  <div className="card">
    <h3>Stock Total</h3>
    <strong>{totalStock}</strong>
    <p>Unidades disponibles</p>
  </div>

  <div className="card">
    <h3>Categorías</h3>
    <strong>{categorias}</strong>
    <p>Categorías registradas</p>
  </div>

  <div className="card">
    <h3>Valor Inventario</h3>
    <strong>RD$ {valorInventario.toLocaleString()}</strong>
    <p>Valor total del inventario</p>
  </div>

  <div className="card">
    <h3>Proveedores</h3>
    <strong>{proveedores}</strong>
    <p>Proveedores registrados</p>
  </div>

  <div className="card">
    <h3>Estado</h3>
    <strong>Activo</strong>
    <p>Sistema funcionando correctamente</p>
  </div>

</div>




          </div>


        )}






        {pagina === "productos" && (

          <ProductManager />

        )}





        {pagina === "categorias" && (

  <CategoryManager />

)}






        {pagina === "proveedores" && (

  <SupplierManager />

)}







        {pagina === "reportes" && (

  <Reports />

)}





      </main>



    </div>

  );

}



export default Dashboard;
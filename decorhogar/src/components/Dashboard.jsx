import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ProductManager from "../components/ProductManager";
import CategoryManager from "../components/CategoryManager";
import SupplierManager from "../components/SupplierManager";
import Reports from "../components/Reports";

function Dashboard({ usuario, cerrarSesion }) {

  const [opcion, setOpcion] = useState("productos");

  const [estadisticas, setEstadisticas] = useState({
    productos: 0,
    bajoStock: 0,
    valor: 0,
  });


  useEffect(() => {

    const datos = localStorage.getItem("productosDecorHogar");

    if(datos){

      const productos = JSON.parse(datos);

      const totalProductos = productos.length;

      const bajoStock = productos.filter(
        producto => producto.stock <= 5
      ).length;


      const valor = productos.reduce(
        (total, producto) =>
          total + (producto.precio * producto.stock),
        0
      );


      setEstadisticas({
        productos: totalProductos,
        bajoStock,
        valor
      });

    }

  }, [opcion]);


  const renderContenido = () => {

    switch(opcion){

      case "productos":
        return <ProductManager />;

      case "categorias":
        return <CategoryManager />;

      case "proveedores":
        return <SupplierManager />;

      case "reportes":
        return <Reports />;

      default:
        return <ProductManager />;

    }

  };


  return (

    <div style={{display:"flex", minHeight:"100vh"}}>

      <Sidebar
        opcion={opcion}
        cambiarOpcion={setOpcion}
      />


      <main
        style={{
          flex:1,
          padding:"30px",
          background:"#f3f4f6"
        }}
      >

        <h1>
          Bienvenido, {usuario.nombre}
        </h1>


        <div
          style={{
            display:"flex",
            gap:"20px",
            margin:"25px 0"
          }}
        >


          <div className="card-dashboard">
            📦 Productos
            <h2>{estadisticas.productos}</h2>
          </div>


          <div className="card-dashboard">
            ⚠️ Bajo stock
            <h2>{estadisticas.bajoStock}</h2>
          </div>


          <div className="card-dashboard">
            💰 Valor inventario
            <h2>
              RD$ {estadisticas.valor.toLocaleString()}
            </h2>
          </div>


        </div>


        {renderContenido()}


      </main>

    </div>

  );

}


export default Dashboard;
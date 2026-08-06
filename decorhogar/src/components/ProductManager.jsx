import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";

function ProductManager() {

  const [productos, setProductos] = useState([]);
  const [buscar, setBuscar] = useState("");

  const [nuevo, setNuevo] = useState({
    nombre: "",
    proveedor: "",
    precio: "",
    stock: "",
    categoria_id: 1
  });

  const [editando, setEditando] = useState(null);

  const token = localStorage.getItem("token");

  const cargarProductos = async () => {

    try {

      const respuesta = await api.get("/productos", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setProductos(respuesta.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {

    cargarProductos();

  }, []);

  const guardarProducto = async (e) => {

    e.preventDefault();

    try {

      if (editando) {
console.log({
  nombre: nuevo.nombre,
  proveedor: nuevo.proveedor,
  precio: Number(nuevo.precio),
  stock: Number(nuevo.stock),
  categoria_id: Number(nuevo.categoria_id)
});
        await api.put(

          `/productos/${editando}`,

          {
            nombre: nuevo.nombre,
            proveedor: nuevo.proveedor,
            precio: Number(nuevo.precio),
            stock: Number(nuevo.stock),
            categoria_id: Number(nuevo.categoria_id)
          },

          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }

        );

        alert("Producto actualizado.");

      } else {

        await api.post(

          "/productos",

          {
            nombre: nuevo.nombre,
            proveedor: nuevo.proveedor,
            precio: Number(nuevo.precio),
            stock: Number(nuevo.stock),
            categoria_id: Number(nuevo.categoria_id)
          },

          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }

        );

        alert("Producto agregado.");

      }

      setNuevo({
        nombre: "",
        proveedor: "",
        precio: "",
        stock: "",
        categoria_id: 1
      });

      setEditando(null);

      cargarProductos();

    } catch (error) {

      console.error(error);

      alert("Error guardando producto.");

    }

  };

  const eliminar = async (id) => {

    if (!window.confirm("¿Eliminar producto?")) return;

    try {

      await api.delete(`/productos/${id}`, {

        headers: {
          Authorization: `Bearer ${token}`
        }

      });

      cargarProductos();

    } catch (error) {

      console.error(error);

    }

  };

  const editar = (producto) => {

    setNuevo({

      nombre: producto.nombre,
      proveedor: producto.proveedor,
      precio: producto.precio,
      stock: producto.stock,
      categoria_id: producto.categoria_id

    });

    setEditando(producto.id);

  };

  const filtrados = useMemo(() => {

    return productos.filter((p) =>
      p.nombre.toLowerCase().includes(buscar.toLowerCase())
    );

  }, [productos, buscar]);
  return (
    <div className="product-manager">

      <h2>Gestión de Productos</h2>

      <input
        type="text"
        placeholder="Buscar producto..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

      <form onSubmit={guardarProducto}>

        <input
          type="text"
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={(e) =>
            setNuevo({ ...nuevo, nombre: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Proveedor"
          value={nuevo.proveedor}
          onChange={(e) =>
            setNuevo({ ...nuevo, proveedor: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Precio"
          value={nuevo.precio}
          onChange={(e) =>
            setNuevo({ ...nuevo, precio: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Stock"
          value={nuevo.stock}
          onChange={(e) =>
            setNuevo({ ...nuevo, stock: e.target.value })
          }
        />

        <button type="submit">
          {editando ? "Actualizar Producto" : "Agregar Producto"}
        </button>

      </form>

      <table border="1" cellPadding="8">

        <thead>

          <tr>

            <th>ID</th>
            <th>Nombre</th>
            <th>Proveedor</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Categoría</th>
            <th>Acciones</th>

          </tr>

        </thead>

        <tbody>

          {filtrados.map((p) => (

            <tr key={p.id}>

              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>{p.proveedor}</td>
              <td>RD$ {p.precio}</td>
              <td>{p.stock}</td>
              <td>{p.categoria_id}</td>

              <td>

                <button
                  type="button"
                  onClick={() => editar(p)}
                  style={{ marginRight: "10px" }}
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => eliminar(p.id)}
                >
                  Eliminar
                </button>

              </td>

            </tr>

          ))}

          {filtrados.length === 0 && (

            <tr>

              <td colSpan="7">

                No hay productos registrados.

              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );

}

export default ProductManager;
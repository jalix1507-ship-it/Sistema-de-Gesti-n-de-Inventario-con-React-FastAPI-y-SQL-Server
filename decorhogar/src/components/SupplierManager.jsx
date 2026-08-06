import React, { useEffect, useState } from "react";

function SupplierManager() {
  const [proveedores, setProveedores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    const datos = localStorage.getItem("proveedoresDecorHogar");

    if (datos) {
      setProveedores(JSON.parse(datos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "proveedoresDecorHogar",
      JSON.stringify(proveedores)
    );
  }, [proveedores]);

  const guardar = (e) => {
    e.preventDefault();

    if (!nombre || !telefono) {
      alert("Complete todos los campos.");
      return;
    }

    if (editando !== null) {
      setProveedores(
        proveedores.map((p) =>
          p.id === editando
            ? { ...p, nombre, telefono }
            : p
        )
      );

      setEditando(null);
    } else {
      setProveedores([
        ...proveedores,
        {
          id: Date.now(),
          nombre,
          telefono,
        },
      ]);
    }

    setNombre("");
    setTelefono("");
  };

  const editar = (p) => {
    setNombre(p.nombre);
    setTelefono(p.telefono);
    setEditando(p.id);
  };

  const eliminar = (id) => {
    if (window.confirm("¿Eliminar proveedor?")) {
      setProveedores(proveedores.filter((p) => p.id !== id));
    }
  };

  return (
    <div>
      <h2>Gestión de Proveedores</h2>

      <form onSubmit={guardar}>
        <input
          placeholder="Proveedor"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <button type="submit">
          {editando !== null ? "Actualizar" : "Agregar"}
        </button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Proveedor</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {proveedores.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.telefono}</td>
              <td>
                <button
                  onClick={() => editar(p)}
                  style={{ marginRight: "10px" }}
                >
                  Editar
                </button>

                <button
                  onClick={() => eliminar(p.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}

          {proveedores.length === 0 && (
            <tr>
              <td colSpan="3">
                No hay proveedores.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SupplierManager;
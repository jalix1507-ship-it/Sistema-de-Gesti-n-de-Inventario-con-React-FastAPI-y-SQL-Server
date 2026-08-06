import React, { useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Reports() {
  const productos = JSON.parse(
    localStorage.getItem("productosDecorHogar") || "[]"
  );

  const totalProductos = productos.length;

  const stockTotal = useMemo(() => {
    return productos.reduce((acc, p) => acc + Number(p.stock), 0);
  }, [productos]);

  const valorInventario = useMemo(() => {
    return productos.reduce(
      (acc, p) => acc + Number(p.stock) * Number(p.precio),
      0
    );
  }, [productos]);

  const bajoStock = productos.filter((p) => Number(p.stock) <= 5);
const exportarPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("DecorHogar", 14, 20);

  doc.setFontSize(12);
  doc.text("Reporte de Inventario", 14, 30);

  doc.text(`Total de Productos: ${totalProductos}`, 14, 40);
  doc.text(`Stock Total: ${stockTotal}`, 14, 48);
  doc.text(
    `Valor del Inventario: RD$ ${valorInventario.toLocaleString()}`,
    14,
    56
  );

  autoTable(doc, {
    startY: 65,
    head: [["Producto", "Categoría", "Proveedor", "Precio", "Stock"]],
    body: productos.map((p) => [
      p.nombre,
      p.categoria,
      p.proveedor,
      `RD$ ${p.precio}`,
      p.stock,
    ]),
  });

  doc.save("Reporte_Inventario_DecorHogar.pdf");
};

  return (
    <div>
      <h2>📊 Reportes del Inventario</h2>
      
<button
  onClick={exportarPDF}
  style={{
    marginTop: "15px",
    marginBottom: "20px",
    padding: "10px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  📄 Exportar Reporte PDF
</button>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div style={card}>
          <h3>Total Productos</h3>
          <h1>{totalProductos}</h1>
        </div>

        <div style={card}>
          <h3>Stock Total</h3>
          <h1>{stockTotal}</h1>
        </div>

        <div style={card}>
          <h3>Valor del Inventario</h3>
          <h1>RD$ {valorInventario.toLocaleString()}</h1>
        </div>

        <div style={card}>
          <h3>Bajo Stock</h3>
          <h1>{bajoStock.length}</h1>
        </div>
      </div>

      <h3 style={{ marginTop: 40 }}>
        Productos con bajo stock
      </h3>

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Stock</th>
          </tr>
        </thead>

        <tbody>
          {bajoStock.length === 0 ? (
            <tr>
              <td colSpan="2">No hay productos con bajo stock.</td>
            </tr>
          ) : (
            bajoStock.map((p) => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>{p.stock}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <h3 style={{ marginTop: 40 }}>
  Inventario Completo
</h3>

<table border="1" cellPadding="8" width="100%">
  <thead>
    <tr>
      <th>Producto</th>
      <th>Categoría</th>
      <th>Proveedor</th>
      <th>Precio</th>
      <th>Stock</th>
    </tr>
  </thead>

  <tbody>
    {productos.map((p) => (
      <tr key={p.id}>
        <td>{p.nombre}</td>
        <td>{p.categoria}</td>
        <td>{p.proveedor}</td>
        <td>RD$ {Number(p.precio).toLocaleString()}</td>
        <td>{p.stock}</td>
      </tr>
    ))}

    {productos.length === 0 && (
      <tr>
        <td colSpan="5">No hay productos registrados.</td>
      </tr>
    )}
  </tbody>
</table>
    </div>
  );
}

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,.1)",
  textAlign: "center",
};

export default Reports;
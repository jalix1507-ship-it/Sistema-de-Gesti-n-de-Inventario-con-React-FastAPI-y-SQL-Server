import "./../styles/sidebar.css";

function Sidebar({ opcion, cambiarOpcion }) {
  return (
    <div className="sidebar">
      <h2>🏠 DecorHogar</h2>

      <button
        className={opcion === "productos" ? "activo" : ""}
        onClick={() => cambiarOpcion("productos")}
      >
        📦 Productos
      </button>

      <button
        className={opcion === "categorias" ? "activo" : ""}
        onClick={() => cambiarOpcion("categorias")}
      >
        🏷 Categorías
      </button>

      <button
        className={opcion === "proveedores" ? "activo" : ""}
        onClick={() => cambiarOpcion("proveedores")}
      >
        🚚 Proveedores
      </button>

      <button
        className={opcion === "reportes" ? "activo" : ""}
        onClick={() => cambiarOpcion("reportes")}
      >
        📊 Reportes
      </button>
    </div>
  );
}

export default Sidebar;
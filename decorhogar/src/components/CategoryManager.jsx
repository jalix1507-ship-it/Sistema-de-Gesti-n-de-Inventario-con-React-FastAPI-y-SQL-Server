import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";


function CategoryManager() {


  const [categorias, setCategorias] = useState([]);

  const [nuevaCategoria, setNuevaCategoria] = useState("");



  useEffect(() => {

    const guardadas = localStorage.getItem("categoriasDecorHogar");

    if (guardadas) {

      setCategorias(JSON.parse(guardadas));

    }

  }, []);




  useEffect(() => {

    localStorage.setItem(
      "categoriasDecorHogar",
      JSON.stringify(categorias)
    );

  }, [categorias]);





  const agregarCategoria = () => {


    if (nuevaCategoria.trim() === "") {

      alert("Escribe una categoría");

      return;

    }



    const nueva = {

      id: Date.now(),

      nombre: nuevaCategoria

    };



    setCategorias([
      ...categorias,
      nueva
    ]);



    setNuevaCategoria("");

  };






  const eliminarCategoria = (id) => {


    setCategorias(
      categorias.filter(
        categoria => categoria.id !== id
      )
    );


  };





  return (

    <div>


      <h2>
        Categorías de Productos
      </h2>


      <div className="formulario">


        <input

          type="text"

          placeholder="Nombre de categoría"

          value={nuevaCategoria}

          onChange={(e)=>
            setNuevaCategoria(e.target.value)
          }

        />


        <button onClick={agregarCategoria}>
          Agregar
        </button>


      </div>





      <div className="lista">


        {
          categorias.map((categoria)=>(


            <div className="card" key={categoria.id}>


              <h3>
                {categoria.nombre}
              </h3>


              <button
                onClick={() =>
                  eliminarCategoria(categoria.id)
                }
              >
                Eliminar
              </button>


            </div>


          ))
        }


      </div>



    </div>

  );

}


export default CategoryManager;
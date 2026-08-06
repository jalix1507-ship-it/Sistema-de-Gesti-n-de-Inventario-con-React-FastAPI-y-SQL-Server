from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.categoria import Categoria
from app.schemas.categoria import CategoriaCrear


router = APIRouter(
    prefix="/categorias",
    tags=["Categorías"]
)


# CREAR
@router.post("/")
def crear_categoria(
    categoria: CategoriaCrear,
    db: Session = Depends(get_db)
):

    nueva = Categoria(
        nombre=categoria.nombre,
        descripcion=categoria.descripcion
    )

    db.add(nueva)
    db.commit()
    db.refresh(nueva)

    return nueva


# LEER TODAS
@router.get("/")
def listar_categorias(
    db: Session = Depends(get_db)
):

    return db.query(Categoria).all()


# LEER UNA
@router.get("/{id}")
def obtener_categoria(
    id: int,
    db: Session = Depends(get_db)
):

    categoria = db.query(Categoria).filter(
        Categoria.id == id
    ).first()

    if not categoria:
        raise HTTPException(
            status_code=404,
            detail="Categoría no encontrada"
        )

    return categoria


# ACTUALIZAR
@router.put("/{id}")
def actualizar_categoria(
    id: int,
    datos: CategoriaCrear,
    db: Session = Depends(get_db)
):

    categoria = db.query(Categoria).filter(
        Categoria.id == id
    ).first()


    if not categoria:
        raise HTTPException(
            status_code=404,
            detail="Categoría no encontrada"
        )


    categoria.nombre = datos.nombre
    categoria.descripcion = datos.descripcion


    db.commit()
    db.refresh(categoria)

    return categoria



# ELIMINAR
@router.delete("/{id}")
def eliminar_categoria(
    id: int,
    db: Session = Depends(get_db)
):

    categoria = db.query(Categoria).filter(
        Categoria.id == id
    ).first()


    if not categoria:
        raise HTTPException(
            status_code=404,
            detail="Categoría no encontrada"
        )


    db.delete(categoria)
    db.commit()


    return {
        "mensaje": "Categoría eliminada"
    }
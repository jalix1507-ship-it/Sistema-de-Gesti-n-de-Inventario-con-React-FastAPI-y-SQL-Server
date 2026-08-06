from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.producto import Producto
from app.schemas.producto import ProductoCrear


router = APIRouter(
    prefix="/productos",
    tags=["Productos"]
)


# CREAR PRODUCTO
@router.post("/")
def crear_producto(
    producto: ProductoCrear,
    db: Session = Depends(get_db)
):

    nuevo = Producto(
        nombre=producto.nombre,
        proveedor=producto.proveedor,
        precio=producto.precio,
        stock=producto.stock,
        categoria_id=producto.categoria_id
    )


    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)

    return nuevo



# LISTAR PRODUCTOS
@router.get("/")
def listar_productos(
    db: Session = Depends(get_db)
):

    return db.query(Producto).all()



# BUSCAR PRODUCTO POR ID
@router.get("/{id}")
def obtener_producto(
    id: int,
    db: Session = Depends(get_db)
):

    producto = db.query(Producto).filter(
        Producto.id == id
    ).first()


    if not producto:
        raise HTTPException(
            status_code=404,
            detail="Producto no encontrado"
        )


    return producto



# ACTUALIZAR PRODUCTO
@router.put("/{id}")
def actualizar_producto(
    id: int,
    datos: ProductoCrear,
    db: Session = Depends(get_db)
):

    producto = db.query(Producto).filter(
        Producto.id == id
    ).first()


    if not producto:
        raise HTTPException(
            status_code=404,
            detail="Producto no encontrado"
        )


    producto.nombre = datos.nombre
    producto.proveedor = datos.proveedor
    producto.precio = datos.precio
    producto.stock = datos.stock
    producto.categoria_id = datos.categoria_id


    db.commit()
    db.refresh(producto)


    return producto



# ELIMINAR PRODUCTO
@router.delete("/{id}")
def eliminar_producto(
    id: int,
    db: Session = Depends(get_db)
):

    producto = db.query(Producto).filter(
        Producto.id == id
    ).first()


    if not producto:
        raise HTTPException(
            status_code=404,
            detail="Producto no encontrado"
        )


    db.delete(producto)
    db.commit()


    return {
        "mensaje": "Producto eliminado"
    }
from pydantic import BaseModel


class ProductoCrear(BaseModel):
    nombre: str
    proveedor: str
    precio: float
    stock: int
    categoria_id: int


class ProductoRespuesta(BaseModel):
    id: int
    nombre: str
    proveedor: str
    precio: float
    stock: int
    categoria_id: int

    class Config:
        from_attributes = True
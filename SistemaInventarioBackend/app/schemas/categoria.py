from pydantic import BaseModel


class CategoriaCrear(BaseModel):
    nombre: str
    descripcion: str


class CategoriaRespuesta(BaseModel):
    id: int
    nombre: str
    descripcion: str

    class Config:
        from_attributes = True
from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database.database import Base


class Producto(Base):

    __tablename__ = "productos"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    nombre = Column(
        String(100),
        nullable=False
    )

    proveedor = Column(
        String(100)
    )

    precio = Column(
        Float
    )

    stock = Column(
        Integer
    )

    categoria_id = Column(
        Integer,
        ForeignKey("categorias.id")
    )
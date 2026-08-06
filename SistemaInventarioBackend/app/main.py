from fastapi import FastAPI

from app.database.database import Base, engine
from fastapi.middleware.cors import CORSMiddleware
from app.models.usuario import Usuario
from app.models.categoria import Categoria
from app.models.producto import Producto
from app.routers import categorias
from app.routers import productos

from app.routers import auth


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Sistema de Gestión de Inventario",
    version="1.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(categorias.router)
app.include_router(productos.router)

@app.get("/")
def inicio():
    return {
        "mensaje": "API del Sistema de Inventario funcionando"
    }
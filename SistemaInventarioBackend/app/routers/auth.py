from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.usuario import Usuario
from app.schemas.usuario import UsuarioCrear, UsuarioLogin
from app.auth.password import encriptar_password, verificar_password
from app.auth.jwt import crear_token


router = APIRouter(
    prefix="/auth",
    tags=["Autenticación"]
)


@router.post("/registro")
def registro(
    usuario: UsuarioCrear,
    db: Session = Depends(get_db)
):

    existe = db.query(Usuario).filter(
        Usuario.email == usuario.email
    ).first()


    if existe:
        raise HTTPException(
            status_code=400,
            detail="El usuario ya existe"
        )


    nuevo_usuario = Usuario(
        nombre=usuario.nombre,
        email=usuario.email,
        password=encriptar_password(usuario.password)
    )


    db.add(nuevo_usuario)
    db.commit()
    db.refresh(nuevo_usuario)


    return {
        "mensaje": "Usuario creado correctamente"
    }



@router.post("/login")
def login(
    datos: UsuarioLogin,
    db: Session = Depends(get_db)
):

    usuario = db.query(Usuario).filter(
        Usuario.email == datos.email
    ).first()


    if not usuario:
        raise HTTPException(
            status_code=401,
            detail="Credenciales incorrectas"
        )


    if not verificar_password(
        datos.password,
        usuario.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Credenciales incorrectas"
        )


    token = crear_token({
        "sub": usuario.email
    })


    return {
        "access_token": token,
        "token_type": "bearer"
    }
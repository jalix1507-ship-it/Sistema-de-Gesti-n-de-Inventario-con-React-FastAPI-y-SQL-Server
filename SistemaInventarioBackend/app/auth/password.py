from passlib.context import CryptContext


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def encriptar_password(password):
    return pwd_context.hash(password)


def verificar_password(password_plano, password_hash):
    return pwd_context.verify(
        password_plano,
        password_hash
    )
from jose import jwt
from datetime import datetime, timedelta
from app.config import SECRET_KEY, ALGORITHM


def crear_token(data):

    informacion = data.copy()

    expiracion = datetime.utcnow() + timedelta(
        minutes=60
    )

    informacion.update({
        "exp": expiracion
    })


    token = jwt.encode(
        informacion,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token
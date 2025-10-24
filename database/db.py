from sqlalchemy import create_engine, Column, Integer, String, func
from sqlalchemy.orm import declarative_base, sessionmaker


import pymysql
import json

DB_NAME = "tarea2"
DB_USERNAME = "cc5002" #cc5002
DB_PASSWORD = "programacionweb" #programacionweb
DB_HOST = "localhost"
DB_PORT = 3306
DB_CHARSET = "utf8"


from sqlalchemy.ext.automap import automap_base


DB_URL = f"mysql+pymysql://{DB_USERNAME}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(DB_URL, echo=False, future=True)
Base = automap_base()
Base.prepare(engine, reflect=True)

Session = sessionmaker(bind=engine, future=True)
session = Session()

## Tablas
Aviso = Base.classes.aviso_adopcion
Foto = Base.classes.foto
Comuna = Base.classes.comuna
Contacto = Base.classes.contactar_por
Comentario = Base.classes.comentario

## Funciones SQL alchemy para consultar la DB
def get_avisos_alchemy(page_size):
    return session.query(Aviso).order_by(Aviso.fecha_ingreso.desc()).limit(page_size).all()

def get_avisos_all_alchemy():
    return session.query(Aviso).order_by(Aviso.fecha_ingreso.desc()).all()

def get_avisos_pag_alchemy(page_size, offset):
    return session.query(Aviso).order_by(Aviso.fecha_ingreso.desc()).limit(page_size).offset(offset).all()

def get_avisos_by_id_alchemy(aviso_id):
    return session.query(Aviso).filter(Aviso.id == aviso_id).first()

def get_image_by_id_alchemy(id):
    return session.query(Foto).filter(Foto.actividad_id == id).all()

def get_comuna_by_id_alchemy(comuna_id):
    return session.query(Comuna).filter(Comuna.id == comuna_id).first()

## Funciones SQL alchemy para escribir la DB
def insertar_aviso(data):
    nuevo_aviso = Aviso(**data)
    session.add(nuevo_aviso)
    session.commit()
    return nuevo_aviso.id

def insertar_foto(aviso_id, ruta_archivo, nombre_archivo):
    nueva_foto = Foto(ruta_archivo=ruta_archivo,
					  nombre_archivo=nombre_archivo,
					  actividad_id=aviso_id)
    session.add(nueva_foto)
    session.commit()

def insertar_contacto(aviso_id, nombre_contacto, identificador):
    nuevo_contacto = Contacto(nombre=nombre_contacto,
							  identificador=identificador,
							  actividad_id=aviso_id)
    session.add(nuevo_contacto)
    session.commit()

def insertar_comentario(nombre, texto, fecha, aviso_id):
    nuevo_comentario = Comentario(nombre=nombre,
                                  texto=texto,
                                  fecha=fecha,
                                  aviso_id=aviso_id)
    session.add(nuevo_comentario)
    session.commit()

# Funciones para consultar la DB y graficar
def get_usuarios_por_dia():
    with Session() as session:
        resultados = (
            session.query(func.date(Aviso.fecha_ingreso).label("fecha"),
                          func.count(Aviso.id).label("cantidad"))
            .group_by(func.date(Aviso.fecha_ingreso))
            .order_by(func.date(Aviso.fecha_ingreso))
            .all()
        )

        data = {
            "fechas": [str(r.fecha) for r in resultados],
            "cantidades": [r.cantidad for r in resultados],
        }
        return data

def get_avisos_por_mascota():
    with Session() as session:
        resultados = (
            session.query(Aviso.tipo,
                          func.count(Aviso.id).label("cantidad"))
            .group_by(Aviso.tipo)
            .all()
        )
        data = []
        for r in resultados:
            data.append({"name": r.tipo.capitalize(), "y": r.cantidad})
        return data

def get_avisos_por_mes():
    with Session() as session:
        resultados = (
            session.query(func.date_format(Aviso.fecha_ingreso, "%m").label("mes"),
                          Aviso.tipo,
                          func.count(Aviso.id).label("cantidad"))
            .group_by("mes", Aviso.tipo)
            .order_by("mes")
            .all()
        )

        data_dict = {}
        for r in resultados:
            if r.mes not in data_dict:
                data_dict[r.mes] = {}
            data_dict[r.mes][r.tipo] = r.cantidad

        data_list = []
        for mes, valores in data_dict.items():
            entry = {"mes": mes}
            entry.update(valores) 
            data_list.append(entry)

        return data_list
    
def get_comentarios(aviso_id):
    comentarios = (
        session.query(Comentario)
        .filter(Comentario.aviso_id == aviso_id)
        .order_by(Comentario.fecha.desc())
        .all()
    )
    data = []
    for c in comentarios:
        data.append({"nombre": c.nombre, "texto": c.texto, "fecha": c.fecha.strftime("%Y-%m-%d %H:%M")})

    return data

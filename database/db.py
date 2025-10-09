from sqlalchemy import create_engine, Column, Integer, String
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



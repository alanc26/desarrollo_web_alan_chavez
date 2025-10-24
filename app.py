from flask import Flask, request, render_template, redirect, url_for, session, flash, jsonify
from utils.validations import  validateData, validateContacto, validateFoto, validate_comment
from database import db
from werkzeug.utils import secure_filename
import hashlib
import filetype
import os
from datetime import datetime


UPLOAD_FOLDER = 'static/uploads'

app = Flask(__name__)


app.secret_key = "s3cr3t_k3y"
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 32 * 1000 * 1000


# --- Routes ---
@app.route("/", methods=["GET"])
def index():
    # para guardar los datos de la tabla
    data = []
    
    # para obtener los ultimos avisos (tamaño variable)
    for aviso in db.get_avisos_alchemy(page_size=5):
        id = aviso.id
        fecha_ingreso = aviso.fecha_ingreso
        comuna_id = aviso.comuna_id
        sector = aviso.sector
        tipo = aviso.tipo
        cantidad = aviso.cantidad
        edad = aviso.edad
        unidad_medida = aviso.unidad_medida

        # obtener fotos segun su id
        fotos = db.get_image_by_id_alchemy(id)
        for foto in fotos:
            ruta = foto.ruta_archivo
        
        # para cambiar m -> meses o a -> años
        if str(unidad_medida) == "m":
            unidad_medida = "meses"
        else:
            unidad_medida = "años"

        # obtener comuna segun su id
        comuna = db.get_comuna_by_id_alchemy(comuna_id).nombre

        # guardamos la informacion obrenida en data
        data.append({
            "fecha": fecha_ingreso,
            "comuna": comuna,
            "sector": sector,
            "tipo": f"{cantidad} {tipo} {edad} {unidad_medida}",
            "ruta_archivo": ruta.replace("\\","/")
        })
    
    return render_template("adopciones/index.html", data=data)


@app.route('/estadisticas')
def estadisticas():
    return render_template('adopciones/estadisticas.html')

@app.route('/datos_1', methods=["GET"])
def datos_1():
    data = db.get_usuarios_por_dia()
    return jsonify(data)

@app.route('/datos_2', methods=["GET"])
def datos_2():
    data = db.get_avisos_por_mascota()
    return jsonify(data)

@app.route('/datos_3', methods=["GET"])
def datos_3():
    data = db.get_avisos_por_mes() 
    return jsonify(data)

@app.route("/agregar_comentario/<int:aviso_id>", methods=["POST"])
def agregar_comentario(aviso_id):
    data = request.get_json()

    nombre = data.get("nombre", "").strip()
    texto = data.get("texto", "").strip()
    fecha_comentario = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

    if validate_comment(nombre,texto):
        
        db.insertar_comentario(nombre,texto,fecha_comentario,aviso_id)

        return jsonify({
            "ok": True,
            "nombre": nombre,
            "texto": texto,
            "fecha": fecha_comentario
        })
    else:
        return jsonify({
            "ok": False,
            "error": "Error en la validación desde el servidor"
        })

@app.route("/comentarios/<int:aviso_id>")
def comentarios(aviso_id):

    data = db.get_comentarios(aviso_id)

    return jsonify(data)


@app.route('/listado', methods=["GET"])
def listado():
    # para la configuracion de pagina
    pagina = request.args.get('pagina', default=1, type=int)
    page_size = 5
    offset = (pagina - 1) * page_size

    # para guardar los datos de la tabla
    data = []

    # obtener los avisos por pagina
    avisos = db.get_avisos_pag_alchemy(page_size, offset)

    # Total de avisos para calcular total de páginas
    total_avisos = len(db.get_avisos_all_alchemy())
    total_paginas = (total_avisos + page_size - 1) // page_size
    
    # para obtener los ultimos avisos (todos)
    for aviso in avisos:
        id = aviso.id
        fecha_ingreso = aviso.fecha_ingreso
        comuna_id = aviso.comuna_id
        sector = aviso.sector
        nombre = aviso.nombre
        tipo = aviso.tipo
        cantidad = aviso.cantidad
        edad = aviso.edad
        unidad_medida = aviso.unidad_medida
        fecha_entrega = aviso.fecha_entrega

        # para ver la cantidad de fotos por id
        fotos = db.get_image_by_id_alchemy(id)
        foto_list = []
        for foto in fotos:
            ruta = foto.ruta_archivo
            foto_list.append(ruta)
        cantidad_foto = len(foto_list)

        # para cambiar m -> meses o a -> años
        if str(unidad_medida) == "m":
            unidad_medida = "meses"
        else:
            unidad_medida = "años"

        # obtener comuna segun su id
        comuna = db.get_comuna_by_id_alchemy(comuna_id).nombre

        # agregamos a data
        data.append({
            "id": id,
            "fecha": fecha_ingreso,
            "fecha_entrega": fecha_entrega,
            "comuna": comuna,
            "sector": sector,
            "tipo": f"{cantidad} {tipo} {edad} {unidad_medida}",
            "nombre_contacto": nombre,
            "ruta_archivo": cantidad_foto,
        })
    return render_template('adopciones/listado.html', data=data, pagina=pagina, total_paginas=total_paginas)

@app.route('/listado_detalle/<int:id>', methods=["GET"])
def detalle(id):

    # obtenemos el aviso segun su id
    aviso = db.get_avisos_by_id_alchemy(id)
    id = aviso.id
    fecha_ingreso = aviso.fecha_ingreso
    comuna_id = aviso.comuna_id
    sector = aviso.sector
    nombre = aviso.nombre
    tipo = aviso.tipo
    cantidad = aviso.cantidad
    edad = aviso.edad
    unidad_medida = aviso.unidad_medida
    fecha_entrega = aviso.fecha_entrega

    # obtenemos la foto(s) segun el id
    fotos = db.get_image_by_id_alchemy(id)
    foto_list = []
    for foto in fotos:
        ruta = foto.ruta_archivo
        foto_list.append(ruta.replace("\\","/"))

    # para cambiar m -> meses o a -> años
    if str(unidad_medida) == "m":
        unidad_medida = "meses"
    else:
        unidad_medida = "años"

    # obtener comuna segun su id
    comuna = db.get_comuna_by_id_alchemy(comuna_id).nombre

    # guardamos en data
    data = {
        "id": id,
        "fecha": fecha_ingreso,
        "fecha_entrega": fecha_entrega,
        "comuna": comuna,
        "sector": sector,
        "tipo": f"{cantidad} {tipo} {edad} {unidad_medida}",
        "nombre_contacto": nombre,
        "imagenes": foto_list,  
    }

    pagina = request.args.get('pagina', 1, type=int)
    return render_template("adopciones/listado_detalle.html", aviso=data, pagina=pagina)

@app.route('/aviso', methods=["GET", "POST"])
def aviso():
    if request.method == "GET":
        return render_template('adopciones/aviso.html')
    elif request.method == "POST":
        
        # Datos principales
        comuna_id = request.form.get('comuna_id')
        sector = request.form.get('sector')
        nombre = request.form.get('nombre')
        email = request.form.get('email')
        celular = request.form.get('celular')
        tipo = request.form.get('mascota')
        cantidad = request.form.get('cantidad')
        edad = request.form.get('edad')
        unidad_medida = request.form.get('medida')
        fecha_entrega = request.form.get('fecha')
        descripcion = request.form.get('descripcion')
        fecha_ingreso = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

        # validador de datos
        data_validado = validateData(comuna_id,sector,nombre,email,celular,tipo,cantidad,edad,unidad_medida,fecha_entrega,fecha_ingreso)

        # Contactos (puede haber varios)
        contactos = []
        container = request.form.getlist('contacto')  
        identificadores = request.form.getlist('url')
        for c, i in zip(container, identificadores):
            if c and i:
                contactos.append((c, i))
        
        # validador de contactos
        contacto_validado = validateContacto(contactos)
            
        # Fotos (puede haber varias)
        fotos = request.files.getlist('foto')
        fotos_list = []

        # validador de fotos
        fotos_validado = validateFoto(fotos)

        # si esta todo validado guardamos en la DB
        if data_validado and contacto_validado and fotos_validado:
            #guardamos las fotos en la ruta
            for foto in fotos:
                if foto:
                    if not os.path.exists(UPLOAD_FOLDER):
                        os.makedirs(UPLOAD_FOLDER)

                    _filename = hashlib.sha256(
                        secure_filename(foto.filename).encode("utf-8")
                    ).hexdigest()
                    _extension = filetype.guess(foto).extension
                    img_filename = f"{_filename}.{_extension}"

                    filepath = os.path.join(UPLOAD_FOLDER, img_filename)
                    foto.save(filepath)

                    fotos_list.append({
                        "ruta_archivo": filepath,
                        "nombre_archivo": foto.filename
                    })
            
            # creamos la data a guardar en la db
            aviso_data = {
                "fecha_ingreso": fecha_ingreso,
                "comuna_id": comuna_id,
                "sector": sector,
                "nombre": nombre,
                "email": email,
                "celular": celular,
                "tipo": tipo,
                "cantidad": cantidad,
                "edad": edad,
                "unidad_medida": unidad_medida,
                "fecha_entrega": fecha_entrega,
                "descripcion": descripcion
            }

            # guardamos la data en la db
            aviso_id = db.insertar_aviso(aviso_data)

            # guardamos las fotos en la db
            for foto in fotos_list:
                db.insertar_foto(aviso_id, foto['ruta_archivo'], foto['nombre_archivo'])

            #guardamos los contacto en la db
            for nombre_contacto, identificador in contactos:
                db.insertar_contacto(aviso_id, nombre_contacto, identificador)

            flash("Aviso agregado correctamente")
            return redirect(url_for('index'))
        
        # si no esta validado volvemos al formulario
        else:
            flash("Error en la validacion desde el servidor")
            return redirect(url_for('aviso'))
    
if __name__ == "__main__":
    app.run(debug=True)

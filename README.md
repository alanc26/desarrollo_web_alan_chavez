# Tarea 3 - Desarrollo Web - Alan Chavez

## Descripción
Esta tarea incluye la implementación de los graficos de estadisticas y la opcion de agregar comentarios en el detalle de los avisos de adopcion.

## Decisiones tomadas
- se opto por usar highcharts en los graficos, este generaba muchos errores de validacion de https://validator.w3.org por lo que se opto por ocupar una version antigua (version 9.3.3) esta version no genera estos errores de validacion.
- se mantuvo el diseño original de la tarea 2
- las funciones que consultan la db se crearon en db.py usando sql alchemy

## importante
- se debe crear la tabla  de comentarios nueva incorporada en tabla-comentario.sql

# Tarea 2 - Desarrollo Web - Alan Chavez

## Descripción
Esta tarea incluye la implementación de la pagina con integracion en una base de datos

## Decisiones tomadas
- Agregué comentarios en el código para mayor claridad.
- la mayoria del comportamiento de la aplicacion depende de app.py.
- Aun se ejecutan validaciones de JS las cuales se encuentran en static
- las validaciones del servidor se encuentran en utils/validations.py
- las funciones sqlAlchemy se encuentran en db.py dentro de database.
- al momento de  enviar una aviso de adopcion las fotos se guardan en la carpeta static/uploads
- como seguridad adicional el nombre de los archivos que se guardan son encriptados con SHA256
- en static/img se encuentran las fotos estaticas de los graficos
- se ocuparon los mismos templates de la tarea 1 pero ahora contienen formato jinja

## importante
- se debe instalar requirements.txt con pip para lograr correr la tarea
- la creacion del usuario se hizo con los datos especificados en la tarea: "CREATE USER 'cc5002'@'localhost' IDENTIFIED BY 'programacionweb';"
- se debe ejecutar las creaciones de usuario, las tablas con tarea2.sql y region-comuna.sql para poblar las comunas en la base de datos
- la base de datos debe estar creada antes de lanzar la aplicacion, es decir se debe crear con los archivos sql dentro de database, y dentro de db solo existen funciones que replican las clases de estas tablas utilizando sqlAlchemy, pero no crea las tablas ,solo las replica.




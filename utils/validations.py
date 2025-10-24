import re
import filetype

def validateComuna(comuna):
    if not comuna:
        return False
    else:
        return True
    
def validateSector(sector):
    if not sector:
        return True # es opcional
    else:
        if len(sector.strip())  > 100:
            return False
        else:
            return True

def validateName(name):
    if not name:
        return False;
    lengthValid = len(name.strip())  >= 3 and len(name.strip())  <= 200
    return lengthValid

def validateEmail(email):
    if not email:
        return False
    lengthValid = len(email) <= 100

    pattern = r'^[\w.]+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$'
    formatValid =  bool(re.fullmatch(pattern, email))

    return lengthValid and formatValid

def validateCelular(celular):
    if not celular: 
        return True # es opcional
  
    pattern = r'^\+\d{3}\.\d{8}$'
    return bool(re.fullmatch(pattern, celular))

def validateTipo(tipo):
    if not tipo:
        return False
    else:
        return True
    
def validateCantidad(cantidad):
    if not cantidad:
        return False

    numCantidad =  int(cantidad)
    if numCantidad >= 1:
        return True
  
    else:
        return False
  
def validateEdad(edad):
    if not edad:
        return False
    numEdad =  int(edad)
    if numEdad >= 1:
        return True
    else:
        return False
    
def validateMedida(medida):
    if not medida:
        return False
    else:
        return True
    
def validateFecha(fecha, actual):
  if not fecha:
      return False
  else:
    if fecha >= actual:
        return True
    else:
        return False
    
def validateData(comuna, sector, name, email, celular, tipo, cantidad, edad, medida, fecha, actual):
    return validateComuna(comuna) and validateSector(sector) and validateName(name) and validateEmail(email) and validateCelular(celular) and validateTipo(tipo) and validateCantidad(cantidad) and validateEdad(edad) and validateMedida(medida) and validateFecha(fecha, actual)

def validateContacto(contactos):
    for contacto in contactos:
        if len(contacto[1]) < 4 :
            return False
    return True

def validateFoto(fotos):
    ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}
    ALLOWED_MIMETYPES = {"image/jpeg", "image/png", "image/gif", "image/webp"}

    for foto in fotos:
        if not foto:
            return False

        if foto.filename == "":
            return False
        
        ftype_guess = filetype.guess(foto)
        if ftype_guess.extension not in ALLOWED_EXTENSIONS:
            return False

        if ftype_guess.mime not in ALLOWED_MIMETYPES:
            return False
    return True
    
##Para validar los comentarios
def validate_comment_name(name):
    lengthValid = len(name.strip())  >= 3 and len(name.strip())  <= 80
    return lengthValid

def validate_comment_text(text):
    lengthValid = len(text.strip())  >= 5
    return lengthValid

def validate_comment(name,text):
    return validate_comment_name(name) and validate_comment_text(text)
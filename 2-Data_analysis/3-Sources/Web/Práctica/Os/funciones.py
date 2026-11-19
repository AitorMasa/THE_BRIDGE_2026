import os
import shutil 
import variables as v


def documentos():
    for i in os.listdir():
         if i.endswith(v.doc_types):
            os.makedirs("Documentos", exist_ok=True)       
            shutil.move(i,"C:\\Users\\AItor\\Downloads\\Documentos")
    return(v.doc_types, i)

def imagenes ():
    for i in os.listdir():
        if i.endswith(v.img_types):
            os.mkdir("Imagenes")       
            shutil.move(i,"C:\\Users\\AItor\\Downloads\\Imagenes")
    return(v.img_types, i)

def instaladores ():
    for i in os.listdir():
        if i.endswith(v.software_types):
            os.makedirs("software", exist_ok=True)       
            shutil.move(i,"C:\\Users\\AItor\\Downloads\\Software")
    return(v.software_types, i)

def otros_tipos ():
    for i in os.listdir():
        if  i.endswith(v.otros):
            os.makedirs("Otros", exist_ok=True)       
            shutil.move(i,"C:\\Users\\AItor\\Downloads\\Otros")
    return(v.otros, i)            
             
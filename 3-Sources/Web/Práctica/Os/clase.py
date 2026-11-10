import os
import shutil
import variables as v


class OrganizadorArchivos:
    def __init__(self, carpeta):
        self.carpeta = carpeta

    def documentos(self):
        carpeta_destino = os.path.join(self.carpeta, "Documentos")
        os.makedirs(carpeta_destino, exist_ok=True)

        for archivo in os.listdir(self.carpeta):
            if archivo.endswith(v.doc_types):
                origen = os.path.join(self.carpeta, archivo)
                shutil.move(origen, carpeta_destino)

    def imagenes(self):
        carpeta_destino = os.path.join(self.carpeta, "Imagenes")
        os.makedirs(carpeta_destino, exist_ok=True)

        for archivo in os.listdir(self.carpeta):
            if archivo.endswith(v.img_types):
                origen = os.path.join(self.carpeta, archivo)
                shutil.move(origen, carpeta_destino)

    def instaladores(self):
        carpeta_destino = os.path.join(self.carpeta, "Software")
        os.makedirs(carpeta_destino, exist_ok=True)

        for archivo in os.listdir(self.carpeta):
            if archivo.endswith(v.software_types):
                origen = os.path.join(self.carpeta, archivo)
                shutil.move(origen, carpeta_destino)

    def otros_tipos(self):
        carpeta_destino = os.path.join(self.carpeta, "Otros")
        os.makedirs(carpeta_destino, exist_ok=True)

        for archivo in os.listdir(self.carpeta):
            if archivo.endswith(v.otros):
                origen = os.path.join(self.carpeta, archivo)
                shutil.move(origen, carpeta_destino)

    def ejecutar(self):
        self.documentos()
        self.imagenes()
        self.instaladores()
        self.otros_tipos()

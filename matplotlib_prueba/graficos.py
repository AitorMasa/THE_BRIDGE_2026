import matplotlib.pyplot as plt
import pandas as pd
import os 
import numpy as np


df = pd.read_csv("C:\\Users\\AItor\\Desktop\\THE_BRIDGE_2026_DS\\TEMARIO_AITOR\\matplotlib_prueba\\urgencias_2025_clean.csv")

print(df.head())
print(df.columns)
print(df["admision_id"].count())
print(df["admision_id"].duplicated().sum())
print(df["admision_id"].nunique())
print(df["admision_id"].unique())# 79919

admisiones = df["hospital"].value_counts()
x = admisiones.index
y= admisiones.values

plt.bar(x,y)
plt.title("Admisiones por Hospital")
plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig(
    r'C:\Users\AItor\Desktop\THE_BRIDGE_2026_DS\TEMARIO_AITOR\matplotlib_prueba\admisiones_hospital.jpg',
    dpi=300,
    bbox_inches="tight"
)
plt.show()

admisiones_fecha= df["fecha_ingreso"].value_counts()

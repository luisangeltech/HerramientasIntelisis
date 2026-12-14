# Conversor de listas `<BR>`

Convierte valores de campos separados por `<BR>` al formato de sección de lista de Intelisis. Procesa los campos `ListaCampos`, `SQL` y `ListaEnCaptura` en archivos `.vis` y `.tbl`.

## Uso

Coloca los archivos en `ConvertidorListasBR/Testing/` y ejecuta desde la raíz:

```bash
npm run convertir:listas-br
```

Los archivos convertidos y `reporte.txt` se guardan en `ConvertidorListasBR/output/` con el mismo nombre que cada entrada. Los archivos de `Testing/` no se modifican.
## Repositorio independiente

La versión autónoma de esta herramienta y su historial propio están en [listBrToField](https://github.com/luisangeltech/listBrToField).

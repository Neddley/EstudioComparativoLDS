# Estudio Comparativo — Libro de Mormón (FIGS + PT)

Aplicación web estática lista para desplegar en **GitHub Pages**.

## Estructura del proyecto

```text
├── index.html          # Página principal (punto de entrada para GitHub Pages)
├── css/
│   └── styles.css      # Estilos personalizados, temas (Claro, Sepia, Oscuro) y diseño responsivo
├── js/
│   ├── i18n.js         # Diccionario de interfaz y nombres de libros (ES, PT, FR, IT, DE)
│   ├── data.js         # Índice global de concordancias y capítulos precargados
│   └── app.js          # Lógica de renderizado, navegación, concordancias e importación JSON
├── .nojekyll           # Evita que GitHub Pages procese el sitio con Jekyll
└── README.md           # Guía de despliegue
```

## Cómo publicarlo en GitHub Pages

1. Crea un nuevo repositorio en [GitHub](https://github.com/new) (por ejemplo, `estudio-comparativo-lds`).
2. Sube **todos** los archivos y carpetas (`index.html`, `css/`, `js/`, `.nojekyll`, `README.md`) manteniendo la misma estructura de carpetas en la raíz del repositorio.
3. En tu repositorio de GitHub, ve a **Settings** → **Pages**.
4. En **Build and deployment** → **Source**, selecciona **Deploy from a branch**.
5. En **Branch**, elige `main` (o `master`) y la carpeta `/ (root)`, luego haz clic en **Save**.
6. Espera 1–2 minutos y tu sitio estará activo en `https://<tu-usuario>.github.io/<nombre-repositorio>/`.

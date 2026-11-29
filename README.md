# Frontend-VanillaJS | Organizador de enlaces

SPA construida con HTML, CSS y JavaScript ES6+ sin framework. Consume la API de enlaces y etiquetas del repositorio [API-REST](https://github.com/victornuneez/API-REST).

## Funcionalidades

- Listar enlaces y filtrar por etiqueta.
- Ver detalles.
- Crear y editar enlaces.
- Votar, comentar y eliminar.
- Navegación dinámica sin recarga completa.

## Tecnologías y estructura

```text
index.html
styles.css                 Estilos CSS propios
api/api.js                 Llamadas Fetch al backend
components/search-results.js
components/details.js
components/addLink.js
components/update.js
components/escapeHTML.js    Escape de contenido dinámico
```

Usa módulos ES y Fetch API. La URL base del backend está escrita en los módulos/API y apunta a `http://localhost:3000`.

## Interfaz

Diseño minimalista y adaptable, con amarillo JavaScript (`#F7DF1E`), encabezado oscuro y fondo claro. Utiliza CSS puro sin dependencias de estilos.

## Ejecución

Requisitos: Python 3 para servir archivos estáticos y el backend API-REST iniciado con MongoDB.

```bash
git clone https://github.com/victornuneez/Frontend-VanillaJS.git
cd App--Frontend-VanillaJS
python -m http.server 5501
```

Abrir `http://localhost:5501` con el backend ejecutándose en `http://localhost:3000`. Si se usa otro puerto o dominio, actualizar la URL base en `api/api.js`.

## Limitaciones

Proyecto académico de ejecución local. El frontend no funciona como aplicación autónoma sin la API.

## Autor

Victor Nuñez

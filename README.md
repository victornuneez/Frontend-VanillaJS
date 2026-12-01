# Frontend-VanillaJS | Organizador de enlaces

**[▶ Probar demo web](https://victornuneez.github.io/Frontend-VanillaJS/)** · [Ver backend de la API](https://github.com/victornuneez/API-REST)

> Demo apta para abrir desde el navegador del celular. Comparte datos de prueba con la versión React; la API alojada en Render puede tardar en responder al primer acceso.

Aplicación web de una sola página (SPA) desarrollada con HTML, CSS y JavaScript puro. Permite organizar recursos y enlaces por categorías, consultar sus detalles y realizar operaciones de creación, edición, eliminación, votación y comentarios.

Proyecto académico orientado a practicar la manipulación del DOM, los módulos ES, la programación asíncrona y la integración de una interfaz web con una API REST, sin utilizar frameworks frontend.

## Funcionalidades

- Listar enlaces y filtrarlos por etiquetas.
- Consultar el detalle de cada recurso, su descripción, URL, votos y comentarios.
- Crear enlaces y asociarlos a una categoría.
- Editar enlaces mediante un formulario que carga sus datos actuales.
- Eliminar recursos, votar y agregar comentarios de hasta 100 caracteres.
- Navegar entre vistas sin recargar toda la página.
- Mostrar estados de carga, resultados vacíos y avisos ante fallos de comunicación.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| HTML5 | Estructura de la página y contenedor de vistas. |
| CSS3 | Diseño responsive, tarjetas, filtros y formularios. |
| JavaScript ES6+ | Lógica de la interfaz y manipulación del DOM. |
| ES Modules | Organización del código en módulos mediante `import` y `export`. |
| Fetch API | Comunicación HTTP con el backend. |
| Async/await | Manejo de operaciones asíncronas. |

No requiere npm, compilación ni dependencias frontend externas.

## Arquitectura

El navegador ejecuta los módulos JavaScript y renderiza dinámicamente las vistas dentro del elemento `#app`. Las operaciones de lectura y escritura se realizan mediante peticiones HTTP al repositorio [API-REST](https://github.com/victornuneez/API-REST), que gestiona la persistencia en MongoDB.

```mermaid
flowchart TD
    U[Usuario] --> V[Interfaz HTML y CSS]
    V --> C[Componentes JavaScript y DOM]
    C --> F[Capa API: Fetch]
    F -->|HTTP y JSON| B[API-REST: Node.js y Express]
    B --> D[(MongoDB)]
```

El backend y la versión [Frontend-React](https://github.com/victornuneez/Frontend-React) son repositorios independientes. Ambas interfaces consumen la misma API.

## Estructura del proyecto

```text
Frontend-VanillaJS/
├── index.html                  # Página base y contenedor de vistas
├── styles.css                  # Estilos de la interfaz
├── api/
│   └── api.js                   # Peticiones al backend
├── components/
│   ├── search-results.js        # Listado, filtros y navegación inicial
│   ├── details.js               # Detalle, votos, comentarios y eliminación
│   ├── addLink.js               # Formulario de creación
│   ├── update.js                # Formulario de edición
│   └── escapeHTML.js            # Escape de datos dinámicos para HTML
└── README.md
```

## Flujo de navegación

El archivo `index.html` carga `components/search-results.js` como módulo de entrada. Cada vista construye su estructura HTML, la inserta en `#app` y registra los eventos necesarios.

```mermaid
flowchart TD
    I[Listado y filtros] --> D[Detalle del enlace]
    I --> C[Crear enlace]
    D --> E[Editar enlace]
    D -->|Volver o eliminar| I
    C -->|Guardar o volver| I
    E -->|Guardar o volver| I
```

### Responsabilidades de los módulos

| Módulo | Responsabilidad |
| --- | --- |
| `search-results.js` | Obtiene etiquetas y enlaces, aplica filtros y renderiza las tarjetas. Evita que respuestas antiguas sobrescriban un filtro más reciente. |
| `details.js` | Consulta un enlace y gestiona votos, comentarios, edición y eliminación. |
| `addLink.js` | Captura los datos del formulario y solicita la creación de un recurso. |
| `update.js` | Carga los valores actuales del enlace y envía los cambios al backend. |
| `escapeHTML.js` | Escapa caracteres especiales de datos dinámicos antes de insertarlos en plantillas HTML. |
| `api.js` | Centraliza las funciones de comunicación mediante Fetch. Comprueba las respuestas HTTP y registra los errores. |

Los componentes utilizan delegación de eventos para responder a las acciones del usuario. No se utiliza un router ni un framework de componentes.

## Integración con la API

URL base del backend: `http://localhost:3000`.

| Función en `api.js` | Método | Endpoint |
| --- | --- | --- |
| `getTags()` | GET | `/app/tags` |
| `getLinksByTag(tagID)` | GET | `/app/links` o `/app/links?id=<tagId>` |
| `getLinkDetailsById(linkID)` | GET | `/app/details/:id` |
| `saveLink(title, url, description, tag)` | POST | `/api/create` |
| `updateLinkById(id, title, url, description)` | PUT | `/api/update/:id` |
| `voteLinkByid(id)` | PATCH | `/api/vote/:id` |
| `addCommentById(id, text)` | PATCH | `/api/comment/:id` |
| `deleteLinkById(id)` | DELETE | `/api/delete/:id` |

El frontend envía JSON en las operaciones que requieren un cuerpo y utiliza las respuestas de la API para actualizar las vistas. La URL base se selecciona en `api/api.js`: en GitHub Pages se utiliza la API pública de Render y en local se conserva http://localhost:3000.

## Interfaz

Diseño minimalista con CSS puro, inspirado en los colores representativos de JavaScript:

| Color | Código | Uso |
| --- | --- | --- |
| Amarillo | `#F7DF1E` | Botones principales, etiqueta seleccionada y detalles de las tarjetas. |
| Negro | `#242424` | Encabezado y marca visual. |
| Fondo claro | `#F8F7F1` | Fondo de la aplicación. |

Las tarjetas se organizan con CSS Grid, los filtros se adaptan al ancho disponible y los formularios utilizan controles con estados de foco visibles. La interfaz mantiene una estética similar a la versión React, con una identidad de color propia.

## Instalación y ejecución local

### 1. Requisitos

- Un navegador moderno con soporte para módulos ES.
- Git.
- Python 3 para iniciar el servidor de archivos estáticos.
- El backend [API-REST](https://github.com/victornuneez/API-REST) ejecutándose en el puerto 3000, con MongoDB disponible. Seguir las instrucciones de su README.

### 2. Clonar el repositorio

```bash
git clone https://github.com/victornuneez/Frontend-VanillaJS.git
cd Frontend-VanillaJS
```

### 3. Iniciar la interfaz

Desde la raíz del repositorio:

```bash
python -m http.server 5501
```

Si el comando de Python en tu sistema es `python3`, usar `python3 -m http.server 5501`.

Abrir [http://localhost:5501](http://localhost:5501) en el navegador. No abrir directamente `index.html` mediante `file://`, ya que la aplicación utiliza módulos ES.

## Comprobaciones manuales

Con el backend y el frontend en ejecución, comprobar las siguientes operaciones:

1. Crear un enlace con una categoría nueva.
2. Verificar que aparece en el listado y que se puede filtrar por su etiqueta.
3. Abrir el detalle y registrar un voto y un comentario.
4. Editar el enlace y comprobar que el formulario muestra sus datos actuales.
5. Eliminar el recurso de prueba.
6. Detener el backend y comprobar que la interfaz muestra un aviso al intentar cargar los enlaces.

Utilizar recursos de prueba para evitar eliminar datos que se quieran conservar.

## Alcance

Proyecto académico con ejecución local y configuración de publicación web. Depende del backend y de MongoDB para almacenar datos. No incorpora autenticación propia, almacenamiento local alternativo ni un proceso de compilación. Las comprobaciones anteriores son manuales, no una suite automatizada.

## GitHub Pages

URL prevista: https://victornuneez.github.io/Frontend-VanillaJS/ (disponible tras un despliegue exitoso).

El workflow `.github/workflows/pages.yml` publica directamente los archivos HTML, CSS y módulos JavaScript desde main. Activar GitHub Actions en Settings > Pages antes de integrar el cambio. No requiere compilación.

La versión pública consume https://linkvault-api-v1ok.onrender.com y comparte los datos de demostración con Frontend-React. No introducir información personal. El servidor gratuito puede entrar en reposo y tardar alrededor de un minuto al iniciar.

## Autor

Victor Nuñez

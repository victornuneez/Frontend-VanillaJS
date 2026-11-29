import { initViewSearch } from "./search-results.js";
import { getLinkDetailsById, updateLinkById } from "../api/api.js";

const updateComponent = () => {
    return `
    <div id="update-container">
        <button id="btn-back" class="btn-secondary">Volver</button>
            <h2>Ingresa los nuevos datos</h2>
            <form id="newlink-form">
                <label for="title">Titulo:</label><br>
                <input type="text" id="title" placeholder="Nuevo titulo del recurso" required><br>
                
                <label for="url">Enlace:</label><br>
                <input type="text" id="url" placeholder="Nuevo enlace, Ej: https://.." required><br>
                
                <label for="description">Descripcion:</label><br>
                <textarea id="description"  placeholder="Descripcion breve" required></textarea><br>

                <button type="submit" id="btn-submit">Guardar</button>
                
            </form>
    </div>
    `;
};


// Funcion que captura los clicks para editar un enlace.
const captureClicksUpdate = (id) => {
    const idUpdate = id;
    const container = document.getElementById('newlink-form');
    
    container.addEventListener('submit', async (event) => {
        event.preventDefault();

            const title = document.getElementById('title').value;
            const url = document.getElementById('url').value;
            const description = document.getElementById('description').value;
            
            const result = await updateLinkById(idUpdate, title, url, description);

            if (result) {
                alert("Recurso actualizado con exito")
                if (container.isConnected) initViewSearch();
    
            } else {
                alert("Hubo un error al actualizar el recurso")
            }
    })
};

// Funcion que captura los clicks en boton de volver y renderiza de nuevo la vista de busqueda por filtros.
const captureClicksBack = async () => {
    const container = document.getElementById('update-container');
    
    container.addEventListener('click', (event) => {

        if(event.target.classList.contains('btn-secondary')) {
            initViewSearch();
        }
    })
};

// Funcion que inicia la vista de actualizar un recurso
const initViewUpdate = async (id) => {
    const idUpdate = id;
    try {
        const app = document.getElementById('app'); // obtenemos el contenedor donde insertaremos nuestros componentes
        app.innerHTML =  updateComponent(); // Inyectamos nuestro componente base
    
        captureClicksBack();
        const view = app.querySelector('#update-container');
        const form = view.querySelector('#newlink-form');
        form.querySelectorAll('input, textarea, button').forEach(el => el.disabled = true);
        const link = await getLinkDetailsById(idUpdate);
        if (!view.isConnected) return;
        if (!link) {
            form.insertAdjacentHTML('beforebegin', '<p class="error-message">No se pudieron cargar los datos del enlace.</p>');
            return;
        }
        form.querySelector('#title').value = link.title;
        form.querySelector('#url').value = link.url;
        form.querySelector('#description').value = link.description;
        form.querySelectorAll('input, textarea, button').forEach(el => el.disabled = false);
        captureClicksUpdate(idUpdate);

    } catch (error) {
        console.error("Hubo un problema: ", error.message);
    }
};

export { initViewUpdate };
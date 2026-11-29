import { initViewSearch } from './search-results.js'
import { initViewUpdate } from './update.js';
import { escapeHTML } from './escapeHTML.js';
import { getLinkDetailsById, addCommentById, deleteLinkById, voteLinkByid } from '../api/api.js';

// Funcion que genera la estructura base del componente de detalles
const detailsComponent = () => {
    return `
    <div id="information-link">
        <button id="btn-back" class="btn-secondary">Volver</button>

        <div id="details-container">
            <!--Aca se inyectan las info detalladas dinamicamente-->        
        </div>
    </div>
    `
};


// Funcion auxiliar que crea y devuelve la lista de comentarios que tiene cada enlace.
const displayComments = (comments) => {
    if(comments.length === 0) {
        return '<p class="status-message">Todavía no hay comentarios.</p>';
    }

    const result = comments.map(comment => `
        <p>${escapeHTML(comment)}</p>
        `).join('');

    return result;
}

// Funcion que renderiza la vista de detalles del enlace seleccionado
const renderDetails = (link) => {
    const container = document.getElementById('details-container');

    if(!link) {
        container.innerHTML = '<p class="error-message">No se pudieron cargar los detalles del enlace.</p>';
        return;
    }

    const detailHTML = `
        <div class="see-more-card">
            <h3>${escapeHTML(link.title)}</h3>
            <p>Descripción: ${escapeHTML(link.description)}</p>
            <p>Enlace: ${escapeHTML(link.url)}</p>
            <div class="actions">
                <button class="btn-vote" data-id="${escapeHTML(link._id)}">
                    Votar ${escapeHTML(link.vote)}
                </button>

                <button class="btn-update" data-id="${escapeHTML(link._id)}">
                    Editar 
                </button> 

                <button class="btn-delete" data-id="${escapeHTML(link._id)}">
                    Eliminar 
                </button>
            </div>

            <div class="comments-section">
                <h4>Comentarios</h4>
                <div id="comments-list">
                    ${displayComments(link.comments ?? [])}
                </div>
                <label for="comment-text">Nuevo comentario</label>
                <textarea maxlength="100" id="comment-text" placeholder="Escribe un comentario"></textarea>
                <button class="btn-comment" data-id="${escapeHTML(link._id)}">Enviar comentario</button>
            </div>
        </div>
        `;
    
    container.innerHTML = detailHTML;
}


// Funcion que captura los clicks en boton de volver y renderiza de nuevo la vista de busqueda por filtros.
const captureClicksBack = async () => {
    const container = document.getElementById('information-link');
    
    container.addEventListener('click', (event) => {

        if(event.target.classList.contains('btn-secondary')) {
            initViewSearch();
        }
    })
};


// Funcion que captura los clicks para votar un enlace y agregar comentarios.
const captureClicksDetails = () => {
    const container = document.getElementById('details-container');
    
    container.addEventListener('click', async (event) => {
        if (event.target.classList.contains('btn-vote')) {
            const id = event.target.dataset.id
            
            const updateVote = await voteLinkByid(id);
            if (!container.isConnected) return;
            if (!updateVote) { alert("No se pudo registrar el voto."); return; }
            event.target.textContent = `Votar ${updateVote.vote}`
        }

        if (event.target.classList.contains('btn-comment')) {
            const id = event.target.dataset.id;
            const text = container.querySelector('#comment-text').value.trim();
            if (!text) return;
            
            const updateComment = await addCommentById(id, text);
            if (!container.isConnected) return;
            if (!updateComment || !Array.isArray(updateComment.comments)) {
                alert("No se pudo guardar el comentario.");
                return;
            }
            container.querySelector('#comments-list').innerHTML = displayComments(updateComment.comments);
            container.querySelector('#comment-text').value = '';
        }
    });
};

const captureClickDelete = () => {
    const container = document.getElementById("details-container");
    container.addEventListener('click', async (event) => {

        if(event.target.classList.contains('btn-delete')) {
            const id = event.target.dataset.id;
            const result = await deleteLinkById(id);

            if (!container.isConnected) return;
            if(result) {
                alert('Recurso eliminado correctamente')
                initViewSearch();
            
            } else {
                alert('Hubo problemas para eliminar el recurso')
            }
        }
    });
};

// Funcion que captura los clics en el boton de editar y pasa el id del recurso a editar.
const captureClicksUpdate = () => {
    const container = document.getElementById("details-container");
    container.addEventListener('click', async (event) => {

        if (event.target.classList.contains('btn-update')) {
            const linkID = event.target.dataset.id;
            await initViewUpdate(linkID);

        }
        
    });
};



// Funcion que inicia la vista de detalles y al capturador de clics de votar, comentar. 
const initViewDetail = async (linkID) => {
    try {
        const app = document.getElementById('app'); // obtenemos el contenedor donde insertaremos nuestros componentes
        app.innerHTML = detailsComponent();  // Inyectamos nuestro componente base
    
        const view = app.querySelector('#information-link');
        captureClicksBack();
        view.querySelector('#details-container').innerHTML = '<p class="status-message">Cargando...</p>';
        // funcion que debe obtener toda la informacion de un link por medio de su ID.
        const link = await getLinkDetailsById(linkID);

        if (!view.isConnected) return;
        if (!link) { renderDetails(null); return; }
        
        renderDetails(link); // renderizar la informacion detallada del item seleccionado
        captureClicksDetails();
        captureClickDelete();
        captureClicksUpdate();
    } catch (error) {
        console.error("Hubo un problema: ", error.message);
    }
};

export { initViewDetail };
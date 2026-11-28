import ui from './ui.js';
import api from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    ui.renderiarPensamentos();
    const form = document.getElementById('pensamento-form');
    form.addEventListener('submit', manipularEnvioFormulario);
})

async function manipularEnvioFormulario(evento) {
    evento.preventDefault();
    const id = document.getElementById('pensamento-id').value;
    const inputConteudo = document.getElementById('pensamento-conteudo').value;
    const inputAutoria = document.getElementById('pensamento-autoria').value;
    try {
        await api.salvarPensamento({
            conteudo: inputConteudo,
            autoria: inputAutoria
        })
        ui.renderiarPensamentos();
    }
    catch {
        alert('Não foi possível salvar o pensamento, tente novamente mais tarde.')
    }
}
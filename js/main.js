import ui from './ui.js';
import api from './api.js';
const botaoCancelar = document.getElementById('botao-cancelar');
const form = document.getElementById('pensamento-form');


document.addEventListener('DOMContentLoaded', () => {
    ui.renderiarPensamentos();
    form.addEventListener('submit', manipularEnvioFormulario);
})

async function manipularEnvioFormulario(evento) {
    evento.preventDefault();
    const id = document.getElementById('pensamento-id').value;
    const inputConteudo = document.getElementById('pensamento-conteudo').value;
    const inputAutoria = document.getElementById('pensamento-autoria').value;
    try {
        if (id) {
            await api.editarPensamento({
                id: id,
                conteudo: inputConteudo,
                autoria: inputAutoria
            })
        } else {
        await api.salvarPensamento({
            conteudo: inputConteudo,
            autoria: inputAutoria
        })
        ui.renderiarPensamentos();
        form.reset();
        }
    }
    catch {
        alert('Não foi possível salvar o pensamento, tente novamente mais tarde.')
    }
}

botaoCancelar.addEventListener('click', () => {
    const form = document.getElementById('pensamento-form');
    form.reset();
})
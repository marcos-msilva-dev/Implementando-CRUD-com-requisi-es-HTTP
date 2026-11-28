import api from './api.js';

const ui = {
    async renderiarPensamentos() {
        try {
            const pensamentos = await api.buscarPensamentos();
            const listaPensamentos = document.getElementById('lista-pensamentos');
            listaPensamentos.replaceChildren();
            pensamentos.forEach(ui.adicionarPensamento);
        }
        catch {
            alert('Não foi possível buscar os pensamentos, tente novamente mais tarde.')
        }
    },

    adicionarPensamento(pensamento) {
        const listaPensamentos = document.getElementById('lista-pensamentos');
        const liPensamento = document.createElement('li');

        liPensamento.classList.add('li-pensamento');
        liPensamento.setAttribute('data-id', pensamento.id);

        const iconeAspas = document.createElement('img');
        iconeAspas.src = 'assets/imagens/aspas-azuis.png';
        iconeAspas.alt = 'Aspas azuis';
        iconeAspas.classList.add('icone-aspas');

        const divConteudo = document.createElement('div');
        divConteudo.classList.add('pensamento-conteudo');
        divConteudo.textContent = pensamento.conteudo;

        const divAutoria = document.createElement('div');
        divAutoria.classList.add('pensamento-autoria');
        divAutoria.textContent = pensamento.autoria;

        liPensamento.appendChild(iconeAspas);
        liPensamento.appendChild(divConteudo);
        liPensamento.appendChild(divAutoria);
        listaPensamentos.appendChild(liPensamento);
    }
}

export default ui
import api from './api.js';

const ui = {
    /**
     * Busca os pensamentos na API e atualiza a lista exibida na interface.
     * Caso a requisição falhe, exibe uma mensagem de alerta ao usuário.
     *
     * @async
     * @returns {Promise<void>} Uma promessa que é concluída após a atualização da interface.
     */
    async renderiarPensamentos() {
        const listaPensamentos = document.getElementById("lista-pensamentos");
        const mensagemVazia = document.getElementById("mensagem-vazia");
        listaPensamentos.innerHTML = ""
        try {
            const pensamentos = await api.buscarPensamentos();
            if (pensamentos.length === 0){
                mensagemVazia.style.display = "block";
            }else{
                mensagemVazia.style.display = "none";
                listaPensamentos.replaceChildren()
                pensamentos.forEach(ui.adicionarPensamento)
            }
        }
        catch {
            mensagemVazia.style.display = "block";
            alert('Não foi possível buscar os pensamentos, tente novamente mais tarde.')
        }
    },

    /**
     * Cria e adiciona um elemento de pensamento à lista exibida na interface.
     *
     * @param {{id: number|string, conteudo: string, autoria: string}} pensamento
     * Objeto contendo os dados do pensamento a ser exibido.
     * @returns {void}
     */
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

        const botaoEditar = document.createElement('button');
        botaoEditar.classList.add('botao-editar');
        botaoEditar.addEventListener('click', () => ui.preencherFormulario(pensamento.id));

        const iconeEditar = document.createElement('img');
        iconeEditar.src = 'assets/imagens/icone-editar.png';
        iconeEditar.alt = 'Ícone de editar';
        botaoEditar.appendChild(iconeEditar);

        const botaoDeletar = document.createElement('button');
        botaoDeletar.classList.add('botao-excluir');
        botaoDeletar.addEventListener('click', async () => {
            try {
                await api.deletarPensamento(pensamento.id);
                ui.renderiarPensamentos();
            } catch (error) {
                alert('Não foi possível deletar o pensamento, tente novamente mais tarde.');
            }
        });

        const iconeDeletar = document.createElement('img');
        iconeDeletar.src = 'assets/imagens/icone-excluir.png';
        iconeDeletar.alt = 'Ícone de excluir';
        botaoDeletar.appendChild(iconeDeletar);

        const icones = document.createElement('div');
        icones.classList.add('icones');
        icones.appendChild(botaoEditar);
        icones.appendChild(botaoDeletar);

        liPensamento.appendChild(iconeAspas);
        liPensamento.appendChild(divConteudo);
        liPensamento.appendChild(divAutoria);
        liPensamento.appendChild(icones);
        listaPensamentos.appendChild(liPensamento);
    },

    async preencherFormulario(pensamentoId) {
        const pensamento = await api.buscarPensamentoPorId(pensamentoId);
        if (pensamento) {
            document.getElementById('pensamento-id').value = pensamento.id;
            document.getElementById('pensamento-conteudo').value = pensamento.conteudo;
            document.getElementById('pensamento-autoria').value = pensamento.autoria;
        }
    }
}

export default ui
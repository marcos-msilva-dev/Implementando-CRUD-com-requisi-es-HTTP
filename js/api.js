const api = {
    /**
     * Busca todos os pensamentos cadastrados no servidor.
     *
     * Envia uma requisição GET para o endpoint `/pensamentos` e
     * converte a resposta da API para objetos JavaScript.
     *
     * @async
     * @returns {Promise<Array<object>|undefined>} Uma promessa que retorna
     * os pensamentos recebidos da API. Retorna `undefined` em caso de erro.
     */
    async buscarPensamentos() {
        try {
            // featch é uma função nativa do JS que faz requisições HTTP. 
            // Ela retorna uma Promise, que é um objeto que representa a eventual conclusão (ou falha) 
            // de uma operação assíncrona e seu valor resultante.
            const response = await fetch('http://localhost:3000/pensamentos');
            // O método json() é usado para analisar a resposta da requisição e convertê-la em um objeto JavaScript.
            const pensamentos = await response.json();
            return pensamentos;
        }
        catch {
            alert('Não foi possível buscar os pensamentos, tente novamente mais tarde.')
        }
    },

    /**
     * Salva um novo pensamento no servidor.
     *
     * Envia uma requisição POST para o endpoint `/pensamentos`, convertendo
     * o objeto recebido em JSON e enviando-o no corpo da requisição.
     *
     * @async
     * @param {object} pensamento - Dados do pensamento que será salvo.
     * @returns {Promise<object|undefined>} Uma promessa que retorna o pensamento
     * salvo pela API. Retorna `undefined` em caso de erro.
     */
    async salvarPensamento(pensamento) {
        try {
            const response = await fetch('http://localhost:3000/pensamentos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pensamento)
            });
            return await response.json();
        }
        catch {
            alert('Não foi possível salvar o pensamento, tente novamente mais tarde.')
        }
    },

    /**
     * Busca um pensamento específico pelo seu identificador.
     *
     * Envia uma requisição GET para o endpoint `/pensamentos/{id}` e
     * converte a resposta da API para um objeto JavaScript.
     *
     * @async
     * @param {string|number} id - Identificador do pensamento a ser buscado.
     * @returns {Promise<object|undefined>} Uma promessa que retorna o pensamento
     * encontrado pela API. Retorna `undefined` em caso de erro.
     */
    async buscarPensamentoPorId(id) {
        try {
            const response = await fetch(`http://localhost:3000/pensamentos/${id}`);
            return await response.json();
        }
        catch {
            alert('Não foi possível buscar o pensamento, tente novamente mais tarde.')
        } 
    },

    /**
     * Edita um pensamento existente no servidor.
     * Envia uma requisição PUT para o endpoint `/pensamentos/{id}`, convertendo
     * o objeto recebido em JSON e enviando-o no corpo da requisição.
     * @async
     * @param {object} pensamento - Dados do pensamento que será editado.
     * @returns {Promise<object|undefined>} Uma promessa que retorna o pensamento
     * editado pela API. Retorna `undefined` em caso de erro.
     */
    async editarPensamento(pensamento) {
        try {
            const response = await fetch(`http://localhost:3000/pensamentos/${pensamento.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pensamento)
            });
            return await response.json();
        }
        catch {
            alert('Não foi possível editar o pensamento, tente novamente mais tarde.')
        }
    },

    /**
     * Deleta um pensamento existente no servidor.
     * Envia uma requisição DELETE para o endpoint `/pensamentos/{id}`.
     * @async
     * @param {string|number} id - Identificador do pensamento a ser deletado.
     * @returns {Promise<object|undefined>} Uma promessa que retorna a resposta
     * da API após a exclusão do pensamento. Retorna `undefined` em caso de erro.
     */
    async deletarPensamento(id) {
        try {
            const response = await fetch(`http://localhost:3000/pensamentos/${id}`, {
                method: 'DELETE'
            });
            return await response.json();
        } catch (error) {
            alert('Não foi possível deletar o pensamento, tente novamente mais tarde.');
        }
    }
}

// export default é uma sintaxe do ES6 que permite exportar um único valor ou função de um módulo.
export default api
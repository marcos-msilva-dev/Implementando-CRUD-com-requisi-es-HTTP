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
            console.log('Pensamentos recebidos:', pensamentos);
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
            return response.json();
        }
        catch {
            alert('Não foi possível salvar o pensamento, tente novamente mais tarde.')
        }
    },

    async buscarPensamentoPorId(id) {
        try {
            const response = await fetch(`http://localhost:3000/pensamentos/${id}`);
            return response.json();
        }
        catch {
            alert('Não foi possível buscar o pensamento, tente novamente mais tarde.')
        } 
    },

    async editarPensamento(pensamento) {
        try {
            const response = await fetch(`http://localhost:3000/pensamentos/${pensamento.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pensamento)
            });
            return response.json();
        }
        catch {
            alert('Não foi possível editar o pensamento, tente novamente mais tarde.')
        }
    }
}

// export default é uma sintaxe do ES6 que permite exportar um único valor ou função de um módulo.
export default api
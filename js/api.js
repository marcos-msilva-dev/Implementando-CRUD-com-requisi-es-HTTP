const api = {
    async buscarPensamentos() {
        try {
            // featch é uma função nativa do JS que faz requisições HTTP. 
            // Ela retorna uma Promise, que é um objeto que representa a eventual conclusão (ou falha) 
            // de uma operação assíncrona e seu valor resultante.
            const response = await fetch ('http://localhost:3000/pensamentos')
            // O método json() é usado para analisar a resposta da requisição e convertê-la em um objeto JavaScript.
            return response.json()
        }
        catch {
            alert('Não foi possível buscar os pensamentos, tente novamente mais tarde.')
        }
    }
}

// export default é uma sintaxe do ES6 que permite exportar um único valor ou função de um módulo.
export default api
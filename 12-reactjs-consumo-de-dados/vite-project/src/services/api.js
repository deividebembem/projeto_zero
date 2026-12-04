import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:3000',

    //Limite de 5 segundos para obter resposta da API.
    // Casso não obtenha os dados, irá parar a solicitação.
    timeout: 5000
})

export default api
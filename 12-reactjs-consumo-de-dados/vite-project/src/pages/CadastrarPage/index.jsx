import { useState } from 'react';
import './styles.css';

export default function Cadastrar() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [erro, setErro] = useState('');

    async function cadastrarCliente(event) {
    // Evita que a página seja recarregada quando mudar os dados.
        event.preventDefault();
        setMensagem('');
        setErro('');
    
        // O código abaixo pode dar erro.
        //O try é para tentar
        // O catch é para capturar o erro e mostrar uma mensagem.
        try{
            await api.post('/usuarios', {nome,email, telefone })
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('Usuário cadastrado com sucesso!')
        } catch (error) {
            console.log('Erro ao cadastrar usuário:', error);
            setErro('Não foi possível cadastrar no momento.');
        }
    }
}

// Formul[ario HTML
return (
    <div>
        <h1>Cadastrar de clientes</h1>
        <p>Preencha os campos abaixo</p>

        <form onSubmit={cadastrarCliente}>
            <label htmlFor="nome">Nome completo </label>
            <input type="text"
                id='nome'onChange={(event) => setNome(event.target.value)}
                placeholder="Digite o nome completo"
                value={nome}
                required
            />

            <label htmlFor="telefone">Telefone </label>
            <input type="text"
                id='telefone'onChange={(event) => setTelefone(event.target.value)}
                placeholder="Digite o telefone"
                value={telefone}
                required
            />

            <label htmlFor="email">Email </label>
            <input type="email"
                id='email'onChange={(event) => setEmail(event.target.value)}
                placeholder="Digite o email"
                value={email}
                required
            />

            <button type="submit">Cadastrar</button>
          </form>  
    </div>
)
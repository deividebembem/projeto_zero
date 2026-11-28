//importações

const express=require('express')
const cors=require('cors')
const {Sequelize,DataTypes} = require('sequelize')

//configurações de acesso ao banco de dados

const sequelize=new Sequelize('projeto_livraria','root','',{
    host:'localhost',
    dialect: 'mysql'
})

//Caracteristicas da tabela no banco de dados.
const Livro= sequelize.define('Cliente', {
    título:{type:DataTypes.STRING,allowNull:false},
    autor:{type:DataTypes.STRING,allowNull:false},
    paginas:{type:DataTypes.NUMBER,allowNull:false},
    preço:{type:DataTypes.STRING,allowNull:false},
    
})

//configurações para rodar o API
const api = express()
api.use(cors())
api.use(express())
const port= 3003

//Cadastrar um novo livro

api.post('/livros',async(req,res)=>{
    try{
        //Virão do Bruno
        const {titulo,autor,paginas,preço} = req.body

        //salvando a tabla no banco de dados.
        await Livro.create({titulo,autor,paginas,preço })

        //reposta da API
        res.status(201).json({mensagem:'O livro foi cadastrado.'})
    }catch (erro){
        res.status(400).json({mensagem: 'Erro ao cadastrar o livro. '})
    }
})

//consultar todos os livros no banco de dados

api.get('/livros',async(req,res)=>{
    try{
        const todosOsLivros = await Livro.findAll()
        res.json(todosOsLivros)
    }catch(erro){
        res.status(500).json({mensagem:'Não foi encontrado nenhum livro cadastrado.'})
    }
})

//iniciando o servidor e conectando ao banco de dados
sequelize.sync().then(()=>{
    api.listen(port,()=> {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectada.')
    })
}).catch((erro)=>{
    console.log('Erro ao conectar o banco de dados.')
    console.log('Encontre o erro: abaixo: \n', erro)
    })
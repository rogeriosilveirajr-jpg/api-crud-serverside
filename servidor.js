// servidor.js
// Servidor HTTP com Express. Recebe as requisições do cliente
// e encaminha para as rotas de aluno.
import express from 'express'
import alunoRoutes from './routes/alunoRoutes.js'

const app = express()
const PORTA = 3000

app.use(express.json()) // permite receber JSON no corpo (body) das requisições

app.get('/', (req, res) => {
  res.send('API CRUD da Universidade funcionando! Acesse /alunos')
})

app.use('/alunos', alunoRoutes)

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

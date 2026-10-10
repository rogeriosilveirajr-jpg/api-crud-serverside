// routes/alunoRoutes.js
// Módulo de rotas: liga cada rota HTTP a uma função do controller.
import express from 'express'
import {
  listarAlunos,
  buscarAluno,
  criarAluno,
  atualizarAluno,
  excluirAluno
} from '../controller/alunoController.js'

const router = express.Router()

router.get('/', listarAlunos)                // GET    /alunos      -> lista todos
router.get('/:matricula', buscarAluno)       // GET    /alunos/1    -> busca um
router.post('/', criarAluno)                 // POST   /alunos      -> insere
router.put('/:matricula', atualizarAluno)    // PUT    /alunos/1    -> altera
router.delete('/:matricula', excluirAluno)   // DELETE /alunos/1    -> exclui

export default router

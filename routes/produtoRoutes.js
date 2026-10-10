// routes/produtoRoutes.js
// Módulo de rotas: liga cada rota HTTP a uma função do controller.
import express from 'express'
import {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  excluirProduto
} from '../controller/produtoController.js'

const router = express.Router()

router.get('/', listarProdutos)        // GET    /produtos      -> lista todos
router.get('/:id', buscarProduto)      // GET    /produtos/1    -> busca um
router.post('/', criarProduto)         // POST   /produtos      -> insere
router.put('/:id', atualizarProduto)   // PUT    /produtos/1    -> altera
router.delete('/:id', excluirProduto)  // DELETE /produtos/1    -> exclui

export default router

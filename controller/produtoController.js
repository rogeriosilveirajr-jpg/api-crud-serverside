// controller/produtoController.js
// Lógica das operações CRUD da tabela produto.
// Cada função recebe (req, res) do Express, executa a query de forma
// assíncrona e trata as exceções com try/catch.
import connect from '../config/db.js'

// READ - lista todos os produtos (com a unidade de medida)
export async function listarProdutos(req, res) {
  try {
    const conn = await connect()
    const sql = `SELECT p.id_produto, p.nome_produto, p.descricao_produto,
                        p.preco_produto, p.id_unid_med, u.abreviacao_unid_med
                   FROM produto p
                   LEFT JOIN unidade_medida u ON u.id_unid_med = p.id_unid_med
                  ORDER BY p.id_produto`
    const [linhas] = await conn.query(sql)
    res.status(200).json(linhas)
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao listar produtos', detalhe: error.message })
  }
}

// READ - busca um produto pelo id
export async function buscarProduto(req, res) {
  try {
    const conn = await connect()
    const sql = 'SELECT * FROM produto WHERE id_produto = ?'
    const [linhas] = await conn.query(sql, [req.params.id])
    if (linhas.length === 0)
      return res.status(404).json({ erro: 'Produto não encontrado' })
    res.status(200).json(linhas[0])
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar produto', detalhe: error.message })
  }
}

// CREATE - insere um novo produto
export async function criarProduto(req, res) {
  try {
    const { nome_produto, descricao_produto, preco_produto, id_unid_med } = req.body
    if (!nome_produto)
      return res.status(400).json({ erro: 'O campo nome_produto é obrigatório' })

    const conn = await connect()
    const sql = `INSERT INTO produto (nome_produto, descricao_produto, preco_produto, id_unid_med)
                 VALUES (?, ?, ?, ?)`
    const [resultado] = await conn.query(sql, [
      nome_produto, descricao_produto ?? null, preco_produto ?? null, id_unid_med ?? null
    ])
    res.status(201).json({
      mensagem: 'Produto inserido com sucesso',
      id_produto: resultado.insertId
    })
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao inserir produto', detalhe: error.message })
  }
}

// UPDATE - altera um produto existente
export async function atualizarProduto(req, res) {
  try {
    const { nome_produto, descricao_produto, preco_produto, id_unid_med } = req.body
    if (!nome_produto)
      return res.status(400).json({ erro: 'O campo nome_produto é obrigatório' })

    const conn = await connect()
    const sql = `UPDATE produto
                    SET nome_produto = ?, descricao_produto = ?, preco_produto = ?, id_unid_med = ?
                  WHERE id_produto = ?`
    const [resultado] = await conn.query(sql, [
      nome_produto, descricao_produto ?? null, preco_produto ?? null, id_unid_med ?? null,
      req.params.id
    ])
    if (resultado.affectedRows === 0)
      return res.status(404).json({ erro: 'Produto não encontrado' })
    res.status(200).json({ mensagem: 'Produto atualizado com sucesso' })
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar produto', detalhe: error.message })
  }
}

// DELETE - exclui um produto
export async function excluirProduto(req, res) {
  try {
    const conn = await connect()
    const sql = 'DELETE FROM produto WHERE id_produto = ?'
    const [resultado] = await conn.query(sql, [req.params.id])
    if (resultado.affectedRows === 0)
      return res.status(404).json({ erro: 'Produto não encontrado' })
    res.status(200).json({ mensagem: 'Produto excluído com sucesso' })
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao excluir produto', detalhe: error.message })
  }
}

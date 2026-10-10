// controller/alunoController.js
// Lógica das operações CRUD da tabela aluno (banco universidade).
// Cada função recebe (req, res) do Express, executa a query de forma
// assíncrona (async/await) e trata as exceções com try/catch.
import connect from '../config/db.js'

// READ - lista todos os alunos
export async function listarAlunos(req, res) {
  try {
    const conn = await connect()
    const [linhas] = await conn.query('SELECT * FROM aluno ORDER BY matricula')
    res.status(200).json(linhas)
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao listar alunos', detalhe: error.message })
  }
}

// READ - busca um aluno pela matrícula
export async function buscarAluno(req, res) {
  try {
    const conn = await connect()
    const [linhas] = await conn.query('SELECT * FROM aluno WHERE matricula = ?', [req.params.matricula])
    if (linhas.length === 0)
      return res.status(404).json({ erro: 'Aluno não encontrado' })
    res.status(200).json(linhas[0])
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar aluno', detalhe: error.message })
  }
}

// CREATE - insere um novo aluno
export async function criarAluno(req, res) {
  try {
    const { nome, curso, email } = req.body
    if (!nome || !curso)
      return res.status(400).json({ erro: 'Os campos nome e curso são obrigatórios' })

    const conn = await connect()
    const sql = 'INSERT INTO aluno (nome, curso, email) VALUES (?, ?, ?)'
    const [resultado] = await conn.query(sql, [nome, curso, email ?? null])
    res.status(201).json({ mensagem: 'Aluno inserido com sucesso', matricula: resultado.insertId })
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao inserir aluno', detalhe: error.message })
  }
}

// UPDATE - altera um aluno existente
export async function atualizarAluno(req, res) {
  try {
    const { nome, curso, email } = req.body
    if (!nome || !curso)
      return res.status(400).json({ erro: 'Os campos nome e curso são obrigatórios' })

    const conn = await connect()
    const sql = 'UPDATE aluno SET nome = ?, curso = ?, email = ? WHERE matricula = ?'
    const [resultado] = await conn.query(sql, [nome, curso, email ?? null, req.params.matricula])
    if (resultado.affectedRows === 0)
      return res.status(404).json({ erro: 'Aluno não encontrado' })
    res.status(200).json({ mensagem: 'Aluno atualizado com sucesso' })
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar aluno', detalhe: error.message })
  }
}

// DELETE - exclui um aluno
export async function excluirAluno(req, res) {
  try {
    const conn = await connect()
    const [resultado] = await conn.query('DELETE FROM aluno WHERE matricula = ?', [req.params.matricula])
    if (resultado.affectedRows === 0)
      return res.status(404).json({ erro: 'Aluno não encontrado' })
    res.status(200).json({ mensagem: 'Aluno excluído com sucesso' })
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao excluir aluno', detalhe: error.message })
  }
}

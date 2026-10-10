// config/db.js
// Módulo de configuração: conexão assíncrona (async/await) com o banco MySQL/MariaDB.
// Baseado no exemplo da aula "Assincronismo em Nodejs (Async/Await)".
import mysql2 from 'mysql2/promise'

// Ajuste aqui se o seu usuário/senha/banco forem diferentes.
// Formato: mysql://usuario:senha@servidor:porta/banco
const URL_BANCO = 'mysql://apicrud:apicrud123@localhost:3306/universidade'

async function connect() {
  // Reaproveita a conexão global se ela ainda estiver aberta
  if (global.connection && !global.connection.connection._closing)
    return global.connection

  try {
    const connection = await mysql2.createConnection(URL_BANCO)
    console.log('Conectado ao SGBD MySQL')
    global.connection = connection
    return connection
  } catch (error) {
    console.error('Erro ao conectar no banco de dados:', error.message)
    throw error
  }
}

export default connect

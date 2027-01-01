// config/db.js
// Módulo de configuração: conexão assíncrona (async/await) com o banco MySQL/MariaDB.
// Baseado no exemplo da aula "Assincronismo em Nodejs (Async/Await)".
import mysql2 from 'mysql2/promise'
import { lerConfigBanco } from './configBanco.js'

const CONFIG_BANCO = lerConfigBanco(process.env)

async function connect() {
  // Reaproveita a conexão global se ela ainda estiver aberta
  if (global.connection && !global.connection.connection._closing)
    return global.connection

  try {
    const connection = await mysql2.createConnection(CONFIG_BANCO)
    console.log('Conectado ao SGBD MySQL')
    global.connection = connection
    return connection
  } catch (error) {
    console.error('Erro ao conectar no banco de dados:', error.message)
    throw error
  }
}

export default connect

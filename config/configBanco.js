// config/configBanco.js
// Lê os dados de conexão das variáveis de ambiente (arquivo .env).
// Assim a senha do banco não fica escrita no código.
const OBRIGATORIAS = ['DB_USER', 'DB_PASSWORD', 'DB_NAME']
const SERVIDOR_PADRAO = 'localhost'
const PORTA_PADRAO = 3306

export function lerConfigBanco(ambiente) {
  const faltando = OBRIGATORIAS.filter(nome => !ambiente[nome])
  if (faltando.length > 0)
    throw new Error(`Configure no arquivo .env: ${faltando.join(', ')}. Use o .env.example como modelo.`)

  const porta = Number(ambiente.DB_PORT || PORTA_PADRAO)
  if (!Number.isInteger(porta))
    throw new Error('DB_PORT precisa ser um número inteiro.')

  return {
    host: ambiente.DB_HOST || SERVIDOR_PADRAO,
    port: porta,
    user: ambiente.DB_USER,
    password: ambiente.DB_PASSWORD,
    database: ambiente.DB_NAME
  }
}

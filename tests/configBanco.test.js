import test from 'node:test'
import assert from 'node:assert/strict'
import { lerConfigBanco } from '../config/configBanco.js'

const ambienteCompleto = { DB_USER: 'usuario', DB_PASSWORD: 's3nh@:com/simbolos', DB_NAME: 'universidade' }

test('usa localhost e 3306 quando o servidor e a porta não são informados', () => {
  const config = lerConfigBanco(ambienteCompleto)

  assert.deepEqual(config, {
    host: 'localhost',
    port: 3306,
    user: 'usuario',
    password: 's3nh@:com/simbolos',
    database: 'universidade'
  })
})

test('usa o servidor e a porta informados', () => {
  const config = lerConfigBanco({ ...ambienteCompleto, DB_HOST: '127.0.0.1', DB_PORT: '3307' })

  assert.equal(config.host, '127.0.0.1')
  assert.equal(config.port, 3307)
})

test('avisa quais variáveis faltam', () => {
  assert.throws(() => lerConfigBanco({ DB_USER: 'usuario' }), /DB_PASSWORD, DB_NAME/)
})

test('recusa porta que não é número', () => {
  assert.throws(() => lerConfigBanco({ ...ambienteCompleto, DB_PORT: 'abc' }), /DB_PORT/)
})

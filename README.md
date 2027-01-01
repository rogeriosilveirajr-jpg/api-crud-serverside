# apicrud – API CRUD da Universidade (Aula 9)

API REST com Node.js, Express e mysql2, organizada nos módulos pedidos em aula:

```
apicrud/
├── config/
│   ├── configBanco.js           -> lê os dados de conexão do arquivo .env
│   └── db.js                    -> conexão assíncrona (async/await) com o MySQL
├── controller/
│   └── alunoController.js       -> lógica das operações CRUD (try/catch)
├── routes/
│   └── alunoRoutes.js           -> rotas HTTP ligadas ao controller
├── servidor.js                  -> servidor Express (porta 3000)
├── tests/                       -> testes da leitura da configuração
├── .env.example                 -> modelo do arquivo .env
├── banco.sql                    -> cria o banco "universidade" e a tabela aluno
├── testes.http                  -> requisições de teste
└── package.json
```

Banco: `universidade`. Tabela alvo: `aluno` (matricula, nome, curso, email).

## Como rodar

Você precisa do Node.js 20.6 ou mais novo e do MySQL ou MariaDB ligado.

1. Abra o `banco.sql` e troque `troque_esta_senha` por uma senha sua. Depois crie o banco:
   ```
   sudo mysql < banco.sql
   ```
   (no Windows/XAMPP: `mysql -u root -p < banco.sql`)
2. Copie o modelo de configuração e coloque a mesma senha em `DB_PASSWORD`:
   ```
   cp .env.example .env
   ```
   O arquivo `.env` fica só no seu computador: o `.gitignore` impede que ele vá para o GitHub.
3. Instalar os pacotes (cria a pasta `node_modules`):
   ```
   npm install
   ```
   (equivale ao `npm init` + `npm install mysql2 express` da aula; o `package.json` já está pronto)
4. Subir o servidor:
   ```
   npm start
   ```
   Deve aparecer `Servidor rodando em http://localhost:3000`.

## Rotas

| Método | Rota            | Ação                    |
|--------|-----------------|-------------------------|
| GET    | /alunos       | lista todos os alunos |
| GET    | /alunos/:matricula   | busca um aluno        |
| POST   | /alunos       | insere um aluno       |
| PUT    | /alunos/:matricula   | altera um aluno       |
| DELETE | /alunos/:matricula   | exclui um aluno       |

Corpo JSON para POST/PUT:
```json
{ "nome": "Fernando Alves", "curso": "Ciência da Computação", "email": "fernando@email.com" }
```

Para rodar os testes da configuração: `npm test`.

Para testar as rotas use o `testes.http` (extensão REST Client do VS Code), Thunder Client, Postman ou Insomnia.
O GET também pode ser testado direto no navegador: http://localhost:3000/alunos

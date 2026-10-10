# apicrud – API CRUD da Universidade (Aula 9)

API REST com Node.js, Express e mysql2, organizada nos módulos pedidos em aula:

```
apicrud/
├── config/
│   └── db.js                    -> conexão assíncrona (async/await) com o MySQL
├── controller/
│   └── alunoController.js       -> lógica das operações CRUD (try/catch)
├── routes/
│   └── alunoRoutes.js           -> rotas HTTP ligadas ao controller
├── servidor.js                  -> servidor Express (porta 3000)
├── banco.sql                    -> cria o banco "universidade" e a tabela aluno
├── testes.http                  -> requisições de teste
└── package.json
```

Banco: `universidade`. Tabela alvo: `aluno` (matricula, nome, curso, email).

## Como rodar

1. Criar o banco (MariaDB/MySQL precisa estar ligado):
   ```
   sudo mysql < banco.sql
   ```
   (no Windows/XAMPP: `mysql -u root -p < banco.sql`)
2. O script também cria o usuário `apicrud` (senha `apicrud123`), que é o usado em `config/db.js`.
   Se quiser outro usuário/senha, ajuste a linha `URL_BANCO` em `config/db.js`.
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

Para testar use o `testes.http` (extensão REST Client do VS Code), Thunder Client, Postman ou Insomnia.
O GET também pode ser testado direto no navegador: http://localhost:3000/alunos

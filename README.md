# Desafio Final – API para Clínica Médica

API com Node.js, Express, Sequelize (PostgreSQL) e autenticação JWT.

## Como rodar

1. Crie o banco no PostgreSQL:
   ```sql
   CREATE DATABASE clinica_db;
   ```
2. Ajuste usuário/senha em `config/config.json` (padrão: `postgres` / `postgres`).
3. Instale e execute:
   ```bash
   npm install
   npx sequelize-cli db:migrate
   npm start
   ```
   A API sobe em `http://localhost:3000`.

> Como o projeto foi montado do zero, os comandos do enunciado equivalem a:
> `npx sequelize-cli init` e
> `npx sequelize-cli model:generate --name Paciente --attributes nome:string,idade:integer,sexo:string,usuario:string,senha:string`

## Rotas

| Método | Rota | Acesso |
|---|---|---|
| GET | `/` | Pública |
| POST | `/pacientes` | Pública (cadastro) |
| POST | `/login` | Pública (retorna o token) |
| GET | `/pacientes` | Privada |
| GET | `/pacientes/:id` | Privada |
| PUT | `/pacientes/:id` | Privada |
| DELETE | `/pacientes/:id` | Privada |

Nas rotas privadas, envie o header `Authorization: Bearer <token>` (no Postman: aba *Authorization* → *Bearer Token*).

## Roteiro de testes no Postman (salve os prints na pasta `prints/`)

1. `GET /` → mensagem de boas-vindas
2. `POST /pacientes` (body JSON) →
   ```json
   { "nome": "Maria Silva", "idade": 30, "sexo": "F", "usuario": "maria", "senha": "123456" }
   ```
3. `POST /login` com `{ "usuario": "maria", "senha": "123456" }` → copie o `token`
4. `POST /login` com senha errada → 401
5. `GET /pacientes` sem token → 401
6. `GET /pacientes` com Bearer Token → lista
7. `GET /pacientes/1` com token → paciente
8. `PUT /pacientes/1` com token e body atualizado → paciente atualizado
9. `DELETE /pacientes/1` com token → mensagem de sucesso

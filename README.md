# API Connect

## Objetivo

A API Connect é uma API REST desenvolvida para realizar o gerenciamento de usuários. O sistema permite cadastrar, listar, buscar, atualizar e remover usuários por meio de requisições HTTP utilizando dados no formato JSON.

O projeto foi desenvolvido como parte de uma atividade acadêmica com o objetivo de aplicar conceitos de desenvolvimento back-end, criação e consumo de APIs, métodos HTTP, códigos de status e organização de projetos.

## Tecnologias utilizadas

* Node.js
* Express.js
* JavaScript
* JSON
* Thunder Client para testes das requisições
* Git
* GitHub

## Como executar o projeto localmente

### 1. Clonar o repositório

Após o projeto ser publicado no GitHub, utilize:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd api-connect
```

### 2. Instalar as dependências

Execute:

```bash
npm install
```

Esse comando instala as dependências necessárias para executar a aplicação.

### 3. Iniciar o servidor

Execute:

```bash
node server.js
```

Se estiver tudo correto, será exibida uma mensagem semelhante a:

```text
Servidor rodando em http://localhost:3000
```

A API estará disponível em:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint        | Descrição                | Status esperado |
| ------ | --------------- | ------------------------ | --------------- |
| POST   | `/usuarios`     | Cadastra um novo usuário | 201 Created     |
| GET    | `/usuarios`     | Lista todos os usuários  | 200 OK          |
| GET    | `/usuarios/:id` | Busca um usuário pelo ID | 200 OK          |
| PUT    | `/usuarios/:id` | Atualiza um usuário      | 200 OK          |
| DELETE | `/usuarios/:id` | Remove um usuário        | 200 OK          |

## Exemplos de requisições

### Criar usuário

**POST**

```text
http://localhost:3000/usuarios
```

Body:

```json
{
    "nome": "Pedro",
    "email": "pedro@email.com"
}
```

Resposta esperada:

```text
201 Created
```

### Criar usuário sem e-mail

**POST**

```text
http://localhost:3000/usuarios
```

Body:

```json
{
    "nome": "João"
}
```

Resposta esperada:

```text
400 Bad Request
```

Resposta:

```json
{
    "error": "Os campos nome e email são obrigatórios."
}
```

### Listar usuários

**GET**

```text
http://localhost:3000/usuarios
```

Resposta esperada:

```text
200 OK
```

### Buscar usuário por ID

**GET**

```text
http://localhost:3000/usuarios/1
```

Resposta esperada:

```text
200 OK
```

### Buscar usuário inexistente

**GET**

```text
http://localhost:3000/usuarios/999
```

Resposta esperada:

```text
404 Not Found
```

### Atualizar usuário

**PUT**

```text
http://localhost:3000/usuarios/1
```

Body:

```json
{
    "nome": "João Atualizado",
    "email": "joao.novo@email.com"
}
```

Resposta esperada:

```text
200 OK
```

### Remover usuário

**DELETE**

```text
http://localhost:3000/usuarios/1
```

Resposta esperada:

```text
200 OK
```

## Estrutura do projeto

```text
api-connect/
├── server.js
├── usuarios.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Autor

Projeto desenvolvido para fins acadêmicos.

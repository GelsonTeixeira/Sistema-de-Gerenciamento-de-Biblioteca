# 📚 API de Gerenciamento de Biblioteca

## 🚀 Tecnologias Utilizadas

- Node.js  
- Express  
- Mongoose  
- Dotenv  
- Nodemon


## ⚙️ Funcionalidades

### 👩‍💼 Autores
- `POST /authors` → Cadastrar um autor  
- `GET /authors` → Listar todos os autores  

### 👥 Usuários
- `POST /users` → Cadastrar um usuário  
- `GET /users` → Listar todos os usuários  

### 📘 Livros
- `POST /books` → Cadastrar um livro (associado a um autor)  
- `GET /books` → Listar todos os livros  

### 🔄 Empréstimos
- `POST /loans` → Criar um novo empréstimo  
- `GET /loans` → Listar todos os empréstimos  
- `PUT /loans/devolver/:loanId` → Devolver um livro  

---

## 🧩 Scripts disponíveis

- `npm run dev` → Inicia a API em modo desenvolvimento  
- `npm run collections` → Limpa e recria todas as coleções do MongoDB  

---

## 🔧 Como executar o projeto

1. Clone o repositório  
2. Instale as dependências:
   ```bash
   npm install

# 📚 API de Gerenciamento de Biblioteca

## 🚀 Tecnologias Utilizadas

- Node.js  
- Express  
- Mongoose  
- Dotenv  
- Nodemon


## ⚙️ Funcionalidades

### 👩‍💼 Autores
- `POST /autores` → Cadastrar um autor  
- `GET /autores` → Listar todos os autores  

### 👥 Usuários
- `POST /usuarios` → Cadastrar um usuário  
- `GET /usuarios` → Listar todos os usuários  

### 📘 Livros
- `POST /livros` → Cadastrar um livro (associado a um autor)  
- `GET /livros` → Listar todos os livros  

### 🔄 Empréstimos
- `POST /emprestimos` → Criar um novo empréstimo  
- `GET /emprestimos` → Listar todos os empréstimos  
- `PUT /emprestimos/devolver/:loanId` → Devolver um livro  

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

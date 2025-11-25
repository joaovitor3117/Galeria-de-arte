# 🎯 Sistema de Gerenciamento de Clientes

Um sistema online completo para gerenciar clientes com autenticação de usuários, construído com **Node.js/Express** no back-end e **HTML/CSS/JavaScript** no front-end, utilizando **MongoDB** como banco de dados.

## ✨ Funcionalidades

### 📱 Telas Disponíveis

1. **Tela de Login/Registro** - Autenticação de usuários
   - Registro de novos usuários
   - Login com email e senha
   - Validação de dados
   - Autenticação com JWT

2. **Painel de Clientes (Dashboard)** - Gerenciamento de clientes
   - Listar todos os clientes
   - Criar novo cliente
   - Editar cliente existente
   - Deletar cliente
   - Exibição organizada em tabela

### 🔐 Recursos de Segurança

- Autenticação JWT (JSON Web Tokens)
- Hash de senhas com bcrypt
- Validação de emails
- CORS habilitado
- Token expira em 24 horas
- Proteção de rotas com token

## 📋 Requisitos

- **Node.js** v14 ou superior
- **MongoDB** (local ou cloud com MongoDB Atlas)
- **npm** (gerenciador de pacotes do Node.js)

## 🚀 Instalação e Execução

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto (já está criado, apenas edite se necessário):

```env
SECRET_KEY=sua_chave_secreta_super_segura_aqui_mude_isto
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=sistema_clientes
PORT=5000
```

**Para MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/
```

### 3. Certificar-se que MongoDB está rodando

**Para MongoDB Local (Windows):**
```powershell
mongod
```

**Ou use MongoDB Cloud (Atlas)** - basta usar a string de conexão correta no `.env`

### 4. Iniciar o servidor

```bash
npm start
```

Ou em modo desenvolvimento (com auto-reload):
```bash
npm run dev
```

O servidor iniciará em: **http://localhost:5000**

## 📚 Estrutura do Projeto

```
mongodb/
├── server.js              # Servidor Express (back-end)
├── package.json           # Dependências do projeto
├── .env                   # Variáveis de ambiente
├── public/
│   ├── index.html         # Página de login/registro
│   ├── dashboard.html     # Página do painel de clientes
│   ├── style.css          # Estilos CSS
│   └── app.js             # Utilidades JavaScript
└── README-NOVO.md         # Este arquivo
```

## 🔗 API REST

### Autenticação

#### Registrar usuário
```
POST /api/registrar
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "senha123"
}

Resposta (201):
{
  "mensagem": "Usuário criado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario_id": "507f1f77bcf86cd799439011"
}
```

#### Login
```
POST /api/login
Content-Type: application/json

{
  "email": "joao@email.com",
  "senha": "senha123"
}

Resposta (200):
{
  "mensagem": "Login realizado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario_id": "507f1f77bcf86cd799439011",
  "nome": "João Silva"
}
```

### Clientes

Todas as rotas de clientes requerem autenticação com token no header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

#### Listar clientes
```
GET /api/clientes
Authorization: Bearer {token}

Resposta (200):
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "nome": "Cliente A",
    "email": "cliente@email.com",
    "telefone": "11999999999",
    "empresa": "Empresa X",
    "data_criacao": "2024-01-15T10:30:00.000Z",
    "ativo": true
  }
]
```

#### Criar cliente
```
POST /api/clientes
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "Novo Cliente",
  "email": "novo@email.com",
  "telefone": "11999999999",
  "empresa": "Empresa Y"
}

Resposta (201):
{
  "mensagem": "Cliente criado com sucesso",
  "_id": "507f1f77bcf86cd799439012"
}
```

#### Obter cliente
```
GET /api/clientes/{cliente_id}
Authorization: Bearer {token}

Resposta (200):
{
  "_id": "507f1f77bcf86cd799439011",
  "nome": "Cliente A",
  "email": "cliente@email.com",
  ...
}
```

#### Atualizar cliente
```
PUT /api/clientes/{cliente_id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "Cliente Atualizado",
  "email": "atualizado@email.com",
  "telefone": "11999999999",
  "empresa": "Empresa Z"
}

Resposta (200):
{
  "mensagem": "Cliente atualizado com sucesso"
}
```

#### Deletar cliente
```
DELETE /api/clientes/{cliente_id}
Authorization: Bearer {token}

Resposta (200):
{
  "mensagem": "Cliente deletado com sucesso"
}
```

## 🎨 Interface do Usuário

### Tela de Login/Registro
- Design responsivo e moderno
- Abas para alternar entre Login e Registro
- Validação de formulários
- Mensagens de erro e sucesso

### Dashboard
- Barra de navegação com nome do usuário
- Tabela de clientes com paginação visual
- Botões para editar e deletar
- Modal para criar/editar clientes
- Confirmação antes de deletar
- Responsivo para celular e tablet

## 🛠️ Tecnologias Utilizadas

### Back-end
- **Express.js** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **JWT** - Autenticação com tokens
- **bcryptjs** - Hash de senhas
- **CORS** - Compartilhamento de recursos

### Front-end
- **HTML5** - Marcação
- **CSS3** - Estilos responsivos
- **JavaScript Vanilla** - Interatividade
- **Fetch API** - Requisições HTTP

## 📝 Exemplos de Uso

### 1. Registrar novo usuário
1. Abra http://localhost:5000
2. Clique na aba "Registro"
3. Preencha nome, email e senha
4. Clique em "Criar Conta"
5. Você será redirecionado para o dashboard

### 2. Adicionar cliente
1. No dashboard, clique em "+ Novo Cliente"
2. Preencha os dados do cliente
3. Clique em "Salvar"
4. O cliente aparecerá na tabela

### 3. Editar cliente
1. Na tabela, clique no ícone ✏️ na linha do cliente
2. Altere os dados desejados
3. Clique em "Salvar"

### 4. Deletar cliente
1. Na tabela, clique no ícone 🗑️ na linha do cliente
2. Confirme a exclusão
3. O cliente será removido

## 🐛 Troubleshooting

### Erro: "Conectado ao MongoDB com sucesso" mas não funciona
- Verifique se MongoDB está realmente rodando
- Verifique a string MONGO_URI no `.env`
- Teste a conexão: `mongo` (para local) ou acesse MongoDB Atlas

### Erro: "ECONNREFUSED"
- Certifique-se que MongoDB está rodando
- Para local: execute `mongod` em outro terminal
- Ou configure para usar MongoDB Atlas

### Erro: "Token inválido"
- O token pode ter expirado (24 horas)
- Faça login novamente
- Limpe o localStorage do navegador

### Erro: "npm: comando não encontrado"
- Instale Node.js em: https://nodejs.org/

## 📞 Suporte

Para mais informações sobre as tecnologias utilizadas:
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Documentation](https://jwt.io/)
- [bcryptjs NPM](https://www.npmjs.com/package/bcryptjs)

## 📄 Licença

Este projeto é de código aberto e pode ser utilizado livremente.

---

**Desenvolvido com ❤️ usando Node.js, Express e MongoDB**
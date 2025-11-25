# 📱 API de Gerenciamento de Clientes

Uma API REST completa com autenticação JWT, integrada com MongoDB.

## ✨ Melhorias Implementadas

✅ **Segurança**
- Chave secreta carregada de variáveis de ambiente
- Configuração do MongoDB por variáveis de ambiente
- Arquivo `.env.example` para referência
- Validações robustas de entrada

✅ **Tratamento de Erros**
- Try-catch em todas as rotas
- Mensagens de erro mais claras
- Validação de IDs (ObjectId)
- Validação de emails

✅ **Qualidade do Código**
- Melhor estrutura de erros
- Validação de dados de entrada
- Uso de `datetime.utcnow()` para consistência
- Arquivo `requirements.txt` para fácil instalação

## 🚀 Instalação Rápida

### 1. Instalar dependências
```bash
pip install -r requirements.txt
```

### 2. Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env com suas configurações
```

### 3. Iniciar o servidor
```bash
python python.py
```

## 📡 Rotas da API

### Autenticação

#### Registrar novo usuário
```bash
POST /api/registrar
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@example.com",
  "senha": "senha123456"
}
```

#### Fazer login
```bash
POST /api/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "senha": "senha123456"
}
```

**Resposta:**
```json
{
  "mensagem": "Login realizado com sucesso",
  "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "usuario_id": "507f1f77bcf86cd799439011",
  "nome": "João Silva"
}
```

### Clientes

Use o `token` recebido no login em todas as requisições:

```bash
Authorization: Bearer <seu_token_aqui>
```

#### Listar clientes
```bash
GET /api/clientes
Authorization: Bearer <token>
```

#### Criar cliente
```bash
POST /api/clientes
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "Empresa ABC",
  "email": "contato@abc.com",
  "telefone": "(11) 98765-4321",
  "empresa": "ABC LTDA"
}
```

#### Obter cliente específico
```bash
GET /api/clientes/<cliente_id>
Authorization: Bearer <token>
```

#### Atualizar cliente
```bash
PUT /api/clientes/<cliente_id>
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "Novo Nome",
  "email": "novo@email.com",
  "telefone": "(11) 99999-9999"
}
```

#### Deletar cliente
```bash
DELETE /api/clientes/<cliente_id>
Authorization: Bearer <token>
```

## ⚙️ Configuração do MongoDB

### MongoDB Local
Se você tem o MongoDB instalado localmente:

```bash
# Certifique-se que está rodando
mongod
```

Deixe a configuração padrão no `.env`:
```
MONGO_URI=mongodb://localhost:27017/
```

### MongoDB Atlas (Cloud)
1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie um cluster
3. Pegue a string de conexão
4. Adicione ao `.env`:

```
MONGO_URI=mongodb+srv://usuario:senha@seu-cluster.mongodb.net/
```

## 🔒 Segurança em Produção

⚠️ **Antes de colocar em produção:**

1. **Mude a SECRET_KEY** - Gere uma chave forte:
   ```python
   import secrets
   print(secrets.token_urlsafe(32))
   ```

2. **Use HTTPS** - Ative SSL/TLS

3. **Desative debug mode** - Mude `debug=False` em `python.py`

4. **Use um servidor WSGI** - Tipo Gunicorn:
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 python:app
   ```

5. **Adicione rate limiting** - Para evitar abuso

6. **Use variáveis de ambiente** - Nunca commite `.env`

## 📚 Estrutura do Banco de Dados

### Collection: usuarios
```json
{
  "_id": ObjectId,
  "nome": "string",
  "email": "string",
  "senha": "string (hashed)",
  "data_criacao": "datetime",
  "ativo": "boolean"
}
```

### Collection: clientes
```json
{
  "_id": ObjectId,
  "usuario_id": "string (ObjectId do usuário)",
  "nome": "string",
  "email": "string",
  "telefone": "string",
  "empresa": "string",
  "data_criacao": "datetime",
  "data_atualizacao": "datetime",
  "ativo": "boolean"
}
```

## 🐛 Solução de Problemas

### MongoDB não está rodando
```bash
# Windows
# Instale via chocolatey ou faça download do instalador

# Linux/Mac
brew services start mongodb-community

# Ou use Docker
docker run -d -p 27017:27017 mongo
```

### Erro de conexão "Connection refused"
- Certifique-se que MongoDB está rodando
- Verifique a porta (padrão: 27017)
- Verifique a `MONGO_URI` no arquivo `.env`

### Token expirado
- Tokens expirando em 24 horas
- Faça login novamente para gerar um novo token

## 📝 Validações Implementadas

✅ Email válido (@)
✅ Senha mínima 6 caracteres
✅ Dados JSON válidos
✅ ObjectId válido
✅ Token JWT válido e não expirado
✅ Autorização de usuário (cada usuário vê apenas seus clientes)

---

**Desenvolvido com ❤️ usando Flask e MongoDB**
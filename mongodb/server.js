const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configurações
const SECRET_KEY = process.env.SECRET_KEY || 'sua_chave_secreta_padrao_nao_use_em_producao_12345';
if (SECRET_KEY === 'sua_chave_secreta_padrao_nao_use_em_producao_12345') {
    console.warn('⚠️  AVISO: Usando chave secreta padrão! Configure SECRET_KEY na variável de ambiente!');
}

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/';
const DATABASE_NAME = process.env.DATABASE_NAME || 'sistema_clientes';

let db;
let usuariosCollection;
let clientesCollection;

// Conectar ao MongoDB
async function conectarMongoDB() {
    try {
        const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        await client.connect();
        await client.admin.command({ ping: 1 });
        
        db = client.db(DATABASE_NAME);
        usuariosCollection = db.collection('usuarios');
        clientesCollection = db.collection('clientes');
        
        console.log('✓ Conectado ao MongoDB com sucesso!');
    } catch (e) {
        console.error(`✗ Erro ao conectar ao MongoDB: ${e}`);
        console.error('  Certifique-se de que o MongoDB está rodando!');
        process.exit(1);
    }
}

// Função para criar token JWT
function criarToken(usuarioId) {
    const payload = {
        usuario_id: usuarioId.toString(),
        exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60)
    };
    return jwt.sign(payload, SECRET_KEY, { algorithm: 'HS256' });
}

// Middleware para verificar token
function verificarToken(req, res, next) {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ erro: 'Token inválido ou expirado' });
        }

        const decoded = jwt.verify(token, SECRET_KEY, { algorithms: ['HS256'] });
        req.usuarioId = decoded.usuario_id;
        next();
    } catch (e) {
        return res.status(401).json({ erro: 'Token inválido ou expirado' });
    }
}

// ===== ROTAS DE AUTENTICAÇÃO =====

// Registrar novo usuário
app.post('/api/registrar', async (req, res) => {
    try {
        const { email, senha, nome } = req.body;

        // Validações
        if (!email || !senha) {
            return res.status(400).json({ erro: 'Email e senha obrigatórios' });
        }

        if (senha.length < 6) {
            return res.status(400).json({ erro: 'Senha deve ter pelo menos 6 caracteres' });
        }

        if (!email.includes('@')) {
            return res.status(400).json({ erro: 'Email inválido' });
        }

        // Verificar se usuário já existe
        const usuarioExistente = await usuariosCollection.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ erro: 'Email já cadastrado' });
        }

        // Hash da senha
        const senhaHash = await bcryptjs.hash(senha, 10);

        // Criar novo usuário
        const usuario = {
            nome: nome || 'Usuário',
            email,
            senha: senhaHash,
            data_criacao: new Date(),
            ativo: true
        };

        const resultado = await usuariosCollection.insertOne(usuario);
        const token = criarToken(resultado.insertedId);

        return res.status(201).json({
            mensagem: 'Usuário criado com sucesso',
            token,
            usuario_id: resultado.insertedId.toString()
        });
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao registrar: ${e.message}` });
    }
});

// Login
app.post('/api/login', async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ erro: 'Email e senha obrigatórios' });
        }

        const usuario = await usuariosCollection.findOne({ email });

        if (!usuario) {
            return res.status(401).json({ erro: 'Email ou senha incorretos' });
        }

        const senhaValida = await bcryptjs.compare(senha, usuario.senha);
        if (!senhaValida) {
            return res.status(401).json({ erro: 'Email ou senha incorretos' });
        }

        const token = criarToken(usuario._id);

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso',
            token,
            usuario_id: usuario._id.toString(),
            nome: usuario.nome
        });
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao fazer login: ${e.message}` });
    }
});

// ===== ROTAS DE CLIENTES =====

// Listar todos os clientes do usuário
app.get('/api/clientes', verificarToken, async (req, res) => {
    try {
        const clientes = await clientesCollection
            .find({ usuario_id: req.usuarioId })
            .toArray();

        const clientesFormatados = clientes.map(cliente => ({
            ...cliente,
            _id: cliente._id.toString()
        }));

        return res.json(clientesFormatados);
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao listar clientes: ${e.message}` });
    }
});

// Criar novo cliente
app.post('/api/clientes', verificarToken, async (req, res) => {
    try {
        const { nome, email, telefone, empresa } = req.body;

        if (!nome || !email) {
            return res.status(400).json({ erro: 'Nome e email obrigatórios' });
        }

        if (!email.includes('@')) {
            return res.status(400).json({ erro: 'Email inválido' });
        }

        const cliente = {
            usuario_id: req.usuarioId,
            nome,
            email,
            telefone: telefone || '',
            empresa: empresa || '',
            data_criacao: new Date(),
            ativo: true
        };

        const resultado = await clientesCollection.insertOne(cliente);

        return res.status(201).json({
            mensagem: 'Cliente criado com sucesso',
            _id: resultado.insertedId.toString()
        });
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao criar cliente: ${e.message}` });
    }
});

// Obter detalhes de um cliente
app.get('/api/clientes/:cliente_id', verificarToken, async (req, res) => {
    try {
        let clienteObjId;
        try {
            clienteObjId = new ObjectId(req.params.cliente_id);
        } catch {
            return res.status(400).json({ erro: 'ID de cliente inválido' });
        }

        const cliente = await clientesCollection.findOne({
            _id: clienteObjId,
            usuario_id: req.usuarioId
        });

        if (!cliente) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }

        cliente._id = cliente._id.toString();
        return res.json(cliente);
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao obter cliente: ${e.message}` });
    }
});

// Atualizar cliente
app.put('/api/clientes/:cliente_id', verificarToken, async (req, res) => {
    try {
        let clienteObjId;
        try {
            clienteObjId = new ObjectId(req.params.cliente_id);
        } catch {
            return res.status(400).json({ erro: 'ID de cliente inválido' });
        }

        const { nome, email, telefone, empresa } = req.body;

        if (email && !email.includes('@')) {
            return res.status(400).json({ erro: 'Email inválido' });
        }

        const updateData = { data_atualizacao: new Date() };
        if (nome) updateData.nome = nome;
        if (email) updateData.email = email;
        if (telefone !== undefined) updateData.telefone = telefone;
        if (empresa !== undefined) updateData.empresa = empresa;

        const resultado = await clientesCollection.updateOne(
            { _id: clienteObjId, usuario_id: req.usuarioId },
            { $set: updateData }
        );

        if (resultado.matchedCount === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }

        return res.json({ mensagem: 'Cliente atualizado com sucesso' });
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao atualizar cliente: ${e.message}` });
    }
});

// Deletar cliente
app.delete('/api/clientes/:cliente_id', verificarToken, async (req, res) => {
    try {
        let clienteObjId;
        try {
            clienteObjId = new ObjectId(req.params.cliente_id);
        } catch {
            return res.status(400).json({ erro: 'ID de cliente inválido' });
        }

        const resultado = await clientesCollection.deleteOne({
            _id: clienteObjId,
            usuario_id: req.usuarioId
        });

        if (resultado.deletedCount === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }

        return res.json({ mensagem: 'Cliente deletado com sucesso' });
    } catch (e) {
        return res.status(500).json({ erro: `Erro ao deletar cliente: ${e.message}` });
    }
});

// ===== ROTA RAIZ =====

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;

conectarMongoDB().then(() => {
    app.listen(PORT, () => {
        console.log('\n' + '='.repeat(50));
        console.log('🚀 Iniciando servidor Express...');
        console.log('='.repeat(50));
        console.log(`Acesse: http://localhost:${PORT}`);
        console.log('='.repeat(50) + '\n');
    });
});
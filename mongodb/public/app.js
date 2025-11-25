// Arquivo de configurações globais do frontend
// Este arquivo pode conter utilidades compartilhadas

// Função para fazer requisições com tratamento de erro
async function apiCall(url, options = {}) {
    const token = localStorage.getItem('token');
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(url, {
            ...options,
            headers
        });

        if (response.status === 401) {
            // Token expirado ou inválido
            localStorage.removeItem('token');
            localStorage.removeItem('usuario_id');
            localStorage.removeItem('nome_usuario');
            window.location.href = '/';
            return null;
        }

        return response;
    } catch (error) {
        console.error('Erro na requisição:', error);
        throw error;
    }
}

// Função para formatar data
function formatarData(data) {
    const d = new Date(data);
    return d.toLocaleDateString('pt-BR');
}

// Função para formatar telefone
function formatarTelefone(telefone) {
    if (!telefone) return '';
    const tel = telefone.replace(/\D/g, '');
    return tel.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

// Função para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Função para exibir notificações
function notificar(mensagem, tipo = 'info', duracao = 5000) {
    const div = document.createElement('div');
    div.className = `notificacao notificacao-${tipo}`;
    div.textContent = mensagem;
    div.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${tipo === 'sucesso' ? '#27ae60' : tipo === 'erro' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 6px;
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(div);
    
    setTimeout(() => {
        div.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => div.remove(), 300);
    }, duracao);
}

// Adicionar animações CSS globais
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
import promptSync from 'prompt-sync';
import { criarCliente } from '../banco/db.js';

const prompt = promptSync();

export async function login() {
    const client = criarCliente();

    try {
        await client.connect();

        console.log('\n🔐 LOGIN\n');

        const email = prompt('Email: ').trim();
        const senha = prompt('Senha: ').trim();

        if (!email || !senha) {
            console.log('❌ Email e senha são obrigatórios.');
            return null;
        }

        const resultado = await client.query(
            'SELECT id, email, nome, tipo FROM usuarios WHERE email = $1 AND senha = $2',
            [email, senha]
        );

        if (resultado.rows.length === 0) {
            console.log('❌ Email ou senha incorretos.');
            return null;
        }

        const usuario = resultado.rows[0];
        console.log(`\n✅ Bem-vindo, ${usuario.nome}!`);
        return usuario;

    } catch (erro) {
        console.log('❌ Erro ao fazer login:', erro.message);
        return null;

    } finally {
        await client.end();
    }
}

export function verificarPermissao(usuario, permissao) {
    if (!usuario) {
        return false;
    }

    // Admin tem acesso total
    if (usuario.tipo === 'admin') {
        return true;
    }

    // Gerente pode: listar, cadastrar, atualizar
    if (usuario.tipo === 'gerente') {
        return ['listar', 'cadastrar', 'atualizar'].includes(permissao);
    }

    // Funcionário pode: apenas listar
    if (usuario.tipo === 'funcionario') {
        return permissao === 'listar';
    }

    return false;
}

export function verificarAcesso(usuario, acao) {
    const permissoes = {
        'listar': ['admin', 'gerente', 'funcionario'],
        'cadastrar': ['admin', 'gerente'],
        'atualizar': ['admin', 'gerente'],
        'remover': ['admin'],
        'gerenciar_usuarios': ['admin']
    };

    if (!usuario) {
        console.log('❌ Acesso negado. Você não está autenticado.');
        return false;
    }

    if (!permissoes[acao]?.includes(usuario.tipo)) {
        console.log(`❌ Acesso negado. Sua função (${usuario.tipo}) não tem permissão para esta ação.`);
        return false;
    }

    return true;
}

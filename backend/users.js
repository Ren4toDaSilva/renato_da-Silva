import promptSync from 'prompt-sync';
import { criarCliente } from '../banco/db.js';

const prompt = promptSync();

export async function cadastrarUsuario() {
    const client = criarCliente();

    try {
        await client.connect();

        console.log('\n👤 CADASTRAR NOVO USUÁRIO\n');

        const email = prompt('Email: ').trim();
        const senha = prompt('Senha: ').trim();
        const nome = prompt('Nome completo: ').trim();
        
        console.log('\nTipos de usuário:');
        console.log('1 - Funcionário');
        console.log('2 - Gerente');
        console.log('3 - Admin');
        const tipoOpcao = prompt('Selecione o tipo: ');

        const tipoMapa = { '1': 'funcionario', '2': 'gerente', '3': 'admin' };
        const tipo = tipoMapa[tipoOpcao];

        if (!tipo) {
            console.log('❌ Tipo inválido.');
            return;
        }

        if (!email || !senha || !nome) {
            console.log('❌ Email, senha e nome são obrigatórios.');
            return;
        }

        // Verifica se já existe
        const verifica = await client.query(
            'SELECT id FROM usuarios WHERE email = $1',
            [email]
        );

        if (verifica.rows.length > 0) {
            console.log('❌ Usuário já existe.');
            return;
        }

        const resultado = await client.query(
            `INSERT INTO usuarios (email, senha, nome, tipo, criado_em)
             VALUES ($1, $2, $3, $4, NOW())
             RETURNING id, email, nome, tipo`,
            [email, senha, nome, tipo]
        );

        console.log('\n✅ Usuário cadastrado com sucesso!');
        console.log(`   ID: ${resultado.rows[0].id}`);
        console.log(`   Email: ${resultado.rows[0].email}`);
        console.log(`   Tipo: ${resultado.rows[0].tipo}`);

    } catch (erro) {
        console.log('❌ Erro ao cadastrar usuário:', erro.message);

    } finally {
        await client.end();
    }
}

export async function listarUsuarios() {
    const client = criarCliente();

    try {
        await client.connect();

        const resultado = await client.query(
            'SELECT id, email, nome, tipo, criado_em FROM usuarios ORDER BY nome'
        );

        console.log('\n👥 LISTA DE USUÁRIOS\n');

        if (resultado.rows.length === 0) {
            console.log('Nenhum usuário cadastrado.');
        } else {
            resultado.rows.forEach(user => {
                console.log(`[${user.id}] ${user.nome}`);
                console.log(`   Email: ${user.email} | Tipo: ${user.tipo}`);
                console.log(`   Criado em: ${new Date(user.criado_em).toLocaleDateString('pt-BR')}`);
                console.log('─────────────────────────────────────────');
            });
            console.log(`\nTotal de usuários: ${resultado.rows.length}`);
        }

    } catch (erro) {
        console.log('❌ Erro ao listar usuários:', erro.message);

    } finally {
        await client.end();
    }
}

export async function removerUsuario() {
    const client = criarCliente();

    try {
        await client.connect();

        const lista = await client.query(
            'SELECT id, nome, email FROM usuarios ORDER BY nome'
        );

        console.log('\n🗑️  REMOVER USUÁRIO\n');
        lista.rows.forEach(user => {
            console.log(`[${user.id}] ${user.nome} (${user.email})`);
        });

        console.log('');
        const id = prompt('ID do usuário a remover: ');

        const busca = await client.query(
            'SELECT nome FROM usuarios WHERE id = $1',
            [id]
        );

        if (busca.rows.length === 0) {
            console.log('❌ Usuário não encontrado.');
            return;
        }

        const confirmacao = prompt(
            `⚠️  Remover "${busca.rows[0].nome}"? Isso não pode ser desfeito. (s/n): `
        );

        if (confirmacao.toLowerCase() !== 's') {
            console.log('Operação cancelada.');
            return;
        }

        await client.query('DELETE FROM usuarios WHERE id = $1', [id]);

        console.log(`\n✅ "${busca.rows[0].nome}" removido do sistema.`);

    } catch (erro) {
        console.log('❌ Erro ao remover usuário:', erro.message);

    } finally {
        await client.end();
    }
}

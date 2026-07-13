import promptSync from 'prompt-sync';
import { criarCliente } from '../banco/db.js';
import { verificarAcesso } from './auth.js';

const prompt = promptSync();

export async function listarItensAutenticado(usuario) {
    if (!verificarAcesso(usuario, 'listar')) {
        return;
    }

    const client = criarCliente();

    try {
        await client.connect();

        const resultado = await client.query(
            'SELECT * FROM itens ORDER BY preco, nome'
        );

        console.log('\n╔════════════════════════════════════════════════════╗');
        console.log('║                 PRODUTOS DISPONÍVEIS                 ║');
        console.log('╚══════════════════════════════════════════════════════╝\n');

        if (resultado.rows.length === 0) {
            console.log('A loja está vazia no momento.');
        } else {
            resultado.rows.forEach(item => {
                console.log(`[${item.id}] ${item.nome}`);
                console.log(` Preço: R$ ${item.preco} | Estoque: ${item.estoque}`);
                console.log(` ${item.descricao}`);
                console.log('─────────────────────────────────────────');
            });
            console.log(`\nTotal de itens: ${resultado.rows.length}`);
        }

    } catch (erro) {
        console.log('❌ Erro ao listar itens:', erro.message);

    } finally {
        await client.end();
    }
}

export async function cadastrarItemAutenticado(usuario) {
    if (!verificarAcesso(usuario, 'cadastrar')) {
        return;
    }

    const client = criarCliente();

    try {
        await client.connect();

        console.log('\n⚗️  CADASTRAR NOVO ITEM\n');

        const nome      = prompt('Nome do item: ');
        const preco     = prompt('Preço: ');
        const estoque   = prompt('Estoque inicial: ');
        const descricao = prompt('Descrição: ');

        if (!nome || !preco) {
            console.log('❌ Nome e preço são obrigatórios.');
            return;
        }

        const resultado = await client.query(
            `INSERT INTO itens (nome, preco, estoque, descricao)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [nome, preco, estoque, descricao]
        );

        console.log('\n✅ Item cadastrado com sucesso!');
        console.log(`   ID gerado pelo banco: ${resultado.rows[0].id}`);
        console.log(`   ${resultado.rows[0].nome} adicionado à loja.`);

    } catch (erro) {
        console.log('❌ Erro ao cadastrar item:', erro.message);

    } finally {
        await client.end();
    }
}

export async function atualizarEstoqueAutenticado(usuario) {
    if (!verificarAcesso(usuario, 'atualizar')) {
        return;
    }

    const client = criarCliente();

    try {
        await client.connect();

        const lista = await client.query(
            'SELECT id, nome, estoque FROM itens ORDER BY nome'
        );

        console.log('\n✏️  ATUALIZAR ESTOQUE\n');
        lista.rows.forEach(item => {
            console.log(`[${item.id}] ${item.nome} — Estoque atual: ${item.estoque}`);
        });

        console.log('');
        const id          = prompt('ID do item: ');
        const novoEstoque = prompt('Novo estoque: ');

        const resultado = await client.query(
            `UPDATE itens
             SET estoque = $1
             WHERE id = $2
             RETURNING nome, estoque`,
            [novoEstoque, id]
        );

        if (resultado.rows.length === 0) {
            console.log('❌ Item não encontrado. Verifique o ID.');
        } else {
            console.log(`\n✅ Estoque atualizado!`);
            console.log(`   ${resultado.rows[0].nome}: ${resultado.rows[0].estoque} unidades`);
        }

    } catch (erro) {
        console.log('❌ Erro ao atualizar estoque:', erro.message);

    } finally {
        await client.end();
    }
}

export async function removerItemAutenticado(usuario) {
    if (!verificarAcesso(usuario, 'remover')) {
        return;
    }

    const client = criarCliente();

    try {
        await client.connect();

        const lista = await client.query(
            'SELECT id, nome FROM itens ORDER BY nome'
        );

        console.log('\n🗑️  REMOVER ITEM\n');
        lista.rows.forEach(item => {
            console.log(`[${item.id}] ${item.nome}`);
        });

        console.log('');
        const id = prompt('ID do item a remover: ');

        const busca = await client.query(
            'SELECT nome FROM itens WHERE id = $1',
            [id]
        );

        if (busca.rows.length === 0) {
            console.log('❌ Item não encontrado.');
            return;
        }

        const confirmacao = prompt(
            `⚠️  Remover "${busca.rows[0].nome}"? Isso não pode ser desfeito. (s/n): `
        );

        if (confirmacao.toLowerCase() !== 's') {
            console.log('Operação cancelada.');
            return;
        }

        await client.query('DELETE FROM itens WHERE id = $1', [id]);

        console.log(`\n✅ "${busca.rows[0].nome}" removido da loja.`);

    } catch (erro) {
        console.log('❌ Erro ao remover item:', erro.message);

    } finally {
        await client.end();
    }
}

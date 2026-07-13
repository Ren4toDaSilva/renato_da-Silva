const { Client } = import('pg');
const prompt = import('prompt-sync')();


const client = new Client({
    host:     'localhost', 
    port:     5432,        
    user:     'postgres',  
    password: 'root', 
    database: 'almoxarifado' 
});

async function minhaFuncao() {

    try {

        await client.connect();
        const resultado = await client.query('SELECT * FROM itens');
        console.log(resultado.rows);

    } catch (erro) {

        console.log('❌ Erro:', erro.message);

    } finally {

        await client.end();

    }
}

async function listarItens() {

    try {

        await client.connect();

        const resultado = await client.query(
            'SELECT * FROM itens ORDER BY preco, nome'
        );

        console.log('\n╔════════════════════════════════════════════════════╗');
        console.log('║                    MENU DO SISTEMA                   ║');
        console.log('╚══════════════════════════════════════════════════════╝\n');

        if (resultado.rows.length === 0) {
            console.log('A loja está vazia no momento.');
        } else {
            resultado.rows.forEach(item => {
                console.log(`[${item.id}] ${item.nome}`);
                console.log(`    Tipo: ${item.tipo} | Preço: R$ ${item.preco} | Estoque: ${item.estoque}`);
                console.log(`    ${item.descricao}`);
                console.log('    ─────────────────────────────────────────');
            });
            console.log(`\nTotal de itens: ${resultado.rows.length}`);
        }

    } catch (erro) {

        console.log('❌ Erro ao listar itens:', erro.message);

    } finally {

        await client.end();

    }
}
import { criarCliente } from './banco/db.js';

const client = criarCliente();

try {
    await client.connect();
    
    console.log('\n🔍 VERIFICAÇÃO DETALHADA\n');
    
    // Verificar conexão
    console.log('✅ Conectado ao banco');
    
    // Contar usuários
    const count = await client.query('SELECT COUNT(*) as total FROM usuarios');
    console.log(`Total de usuários: ${count.rows[0].total}`);
    
    // Listar todos
    const todos = await client.query('SELECT * FROM usuarios');
    console.log(`\nUsuários no banco:`);
    todos.rows.forEach(u => {
        console.log(`  - ${u.email} | ${u.nome} | ${u.tipo}`);
    });
    
    // Teste exato
    console.log(`\n🔐 Teste exato de login:`);
    const resultado = await client.query(
        'SELECT * FROM usuarios WHERE email = $1 AND senha = $2',
        ['admin@loja.com', '123456']
    );
    
    if (resultado.rows.length === 0) {
        console.log('❌ Nenhum resultado!');
        
        // Teste sem senha
        const teste = await client.query(
            'SELECT * FROM usuarios WHERE email = $1',
            ['admin@loja.com']
        );
        console.log(`\nTeste só com email: ${teste.rows.length} resultado(s)`);
        if (teste.rows.length > 0) {
            console.log(`Senha no banco: "${teste.rows[0].senha}"`);
            console.log(`Match com 123456: ${teste.rows[0].senha === '123456'}`);
        }
    } else {
        console.log(`✅ Login bem-sucedido! Encontrou ${resultado.rows.length} usuário(s)`);
    }
    
} catch (erro) {
    console.log('❌ Erro:', erro.message);
} finally {
    await client.end();
}

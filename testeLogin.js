import { criarCliente } from './banco/db.js';

const client = criarCliente();

try {
    await client.connect();
    
    console.log('\n🔍 TESTE DE LOGIN:\n');
    
    const email = 'admin@loja.com';
    const senha = '123456';
    
    console.log(`Email: ${email}`);
    console.log(`Senha: ${senha}`);
    
    const resultado = await client.query(
        'SELECT id, email, nome, tipo FROM usuarios WHERE email = $1 AND senha = $2',
        [email, senha]
    );
    
    console.log(`\nResultado: ${resultado.rows.length} linha(s)\n`);
    
    if (resultado.rows.length > 0) {
        console.log('✅ Login bem-sucedido!');
        console.log(resultado.rows[0]);
    } else {
        console.log('❌ Login falhou!');
        
        // Teste com apenas email
        const teste1 = await client.query(
            'SELECT * FROM usuarios WHERE email = $1',
            [email]
        );
        console.log(`\nUsuários com email ${email}: ${teste1.rows.length}`);
    }
    
} catch (erro) {
    console.log('❌ Erro:', erro.message);
} finally {
    await client.end();
}

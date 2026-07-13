import promptSync from 'prompt-sync';
import { criarCliente } from './banco/db.js';

const prompt = promptSync();

const client = criarCliente();

try {
    await client.connect();
    
    console.log('\n🔐 TESTE DE LOGIN INTERATIVO\n');
    
    const email_input = prompt('Email: ');
    const senha_input = prompt('Senha: ');
    
    const email = email_input.trim();
    const senha = senha_input.trim();
    
    console.log(`\nEmail bruto: "${email_input}"`);
    console.log(`Senha bruta: "${senha_input}"`);
    console.log(`\nEmail trimmed: "${email}"`);
    console.log(`Senha trimmed: "${senha}"`);
    
    console.log(`\nComparando com banco...`);
    
    const resultado = await client.query(
        'SELECT id, email, nome, tipo, senha FROM usuarios WHERE email = $1',
        [email]
    );
    
    if (resultado.rows.length === 0) {
        console.log('❌ Usuário não encontrado');
    } else {
        const user = resultado.rows[0];
        console.log(`\n✅ Usuário encontrado:`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Senha no banco: ${user.senha}`);
        console.log(`   Senha digitada: ${senha}`);
        console.log(`   Match: ${user.senha === senha ? '✅ SIM' : '❌ NÃO'}`);
    }
    
} catch (erro) {
    console.log('❌ Erro:', erro.message);
} finally {
    await client.end();
}

import { criarCliente } from './banco/db.js';

const client = criarCliente();

try {
    await client.connect();
    
    console.log('\n📊 USUÁRIOS NO BANCO DE DADOS:\n');
    const resultado = await client.query('SELECT * FROM usuarios;');
    
    if (resultado.rows.length === 0) {
        console.log('❌ Nenhum usuário encontrado!');
    } else {
        resultado.rows.forEach(u => {
            console.log(`ID: ${u.id} | Email: ${u.email} | Senha: ${u.senha} | Nome: ${u.nome} | Tipo: ${u.tipo}`);
        });
    }
    
} catch (erro) {
    console.log('❌ Erro:', erro.message);
} finally {
    await client.end();
}

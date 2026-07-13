import { menu } from './backend/menu.js';
import { inicializarBanco } from './banco/inicializar.js';

console.log('\n🚀 Iniciando aplicação...\n');

try {
    await inicializarBanco();
    await menu();
} catch (erro) {
    console.log('❌ Erro fatal:', erro.message);
    process.exit(1);
}
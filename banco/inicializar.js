import { criarCliente } from './db.js';

export async function inicializarBanco() {
    const client = criarCliente();

    try {
        await client.connect();
        console.log('🔧 Inicializando banco de dados...\n');

        // Criar tabela de usuários
        await client.query(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id SERIAL PRIMARY KEY,
                email VARCHAR(100) NOT NULL UNIQUE,
                senha VARCHAR(255) NOT NULL,
                nome VARCHAR(150) NOT NULL,
                tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('funcionario', 'gerente', 'admin')),
                ativo BOOLEAN DEFAULT true,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Tabela de usuários criada/verificada');

        // Criar tabela de itens
        await client.query(`
            CREATE TABLE IF NOT EXISTS itens (
                id SERIAL PRIMARY KEY,
                nome VARCHAR(100) NOT NULL,
                preco DECIMAL(10, 2) NOT NULL,
                estoque INTEGER NOT NULL DEFAULT 0,
                descricao TEXT,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Tabela de itens criada/verificada');

        // Criar tabela de logs (opcional)
        await client.query(`
            CREATE TABLE IF NOT EXISTS logs (
                id SERIAL PRIMARY KEY,
                usuario_id INTEGER REFERENCES usuarios(id),
                acao VARCHAR(100) NOT NULL,
                tabela VARCHAR(50) NOT NULL,
                registro_id INTEGER NOT NULL,
                dados_anteriores TEXT,
                dados_novos TEXT,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Tabela de logs criada/verificada');

        // Criar índices
        await client.query(`CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email)`);
        await client.query(`CREATE INDEX IF NOT EXISTS idx_usuarios_tipo ON usuarios(tipo)`);
        await client.query(`CREATE INDEX IF NOT EXISTS idx_itens_nome ON itens(nome)`);
        console.log('✅ Índices criados/verificados');

        // Inserir admin padrão se não existir
        const adminExiste = await client.query(
            `SELECT id FROM usuarios WHERE email = $1`,
            ['admin@loja.com']
        );

        if (adminExiste.rows.length === 0) {
            await client.query(
                `INSERT INTO usuarios (email, senha, nome, tipo) 
                 VALUES ($1, $2, $3, $4)`,
                ['admin@loja.com', '123456', 'Administrador', 'admin']
            );
            console.log('✅ Usuário admin padrão criado');
            console.log('   📧 Email: admin@loja.com');
            console.log('   🔑 Senha: 123456\n');
        } else {
            console.log('✅ Usuário admin já existe\n');
        }

        console.log('✅ Banco de dados inicializado com sucesso!\n');

    } catch (erro) {
        console.log('❌ Erro ao inicializar banco:', erro.message);
        throw erro;

    } finally {
        await client.end();
    }
}

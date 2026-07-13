# 🔐 Sistema de Autenticação e Autorização

## 📋 Estrutura do Sistema

### Tipos de Usuário e Permissões

#### 👤 Funcionário
- ✅ Ver produtos
- ❌ Cadastrar produtos
- ❌ Atualizar estoque
- ❌ Remover produtos
- ❌ Gerenciar usuários

#### 👨‍💼 Gerente
- ✅ Ver produtos
- ✅ Cadastrar produtos
- ✅ Atualizar estoque
- ❌ Remover produtos
- ❌ Gerenciar usuários

#### 🔑 Admin
- ✅ Ver produtos
- ✅ Cadastrar produtos
- ✅ Atualizar estoque
- ✅ Remover produtos
- ✅ Gerenciar usuários
- ✅ Criar/Remover usuários
- ✅ Atribuir tipos de usuário

---

## 🚀 Como Configurar

### 1. Criar as Tabelas no Banco de Dados

Execute o script SQL abaixo no pgAdmin ou psql:

```sql
-- Abra o banco de dados 'almoxarifado' e execute o arquivo:
-- banco/setup.sql
```

Ou execute via terminal:
```bash
psql -U postgres -d almoxarifado -f banco/setup.sql
```

### 2. Usuário Admin Padrão

Após executar o script, você terá acesso com:
- **Email:** `admin@loja.com`
- **Senha:** `123456`

⚠️ **Importante:** Altere a senha do admin após o primeiro login!

---

## 📁 Estrutura de Arquivos

```
app.js                          # Arquivo principal
├── backend/
│   ├── menu.js               # Menus do sistema (inicial, por tipo de usuário)
│   ├── auth.js               # Funções de login e verificação de permissões
│   ├── users.js              # Gerenciamento de usuários (CRUD)
│   ├── products.js           # Funções de produtos (sem autenticação)
│   └── produtosAutenticado.js # Funções de produtos com verificação de acesso
├── banco/
│   ├── db.js                 # Configuração do banco de dados
│   └── setup.sql             # Script para criar tabelas
└── package.json              # Dependências do projeto
```

---

## 🔄 Fluxo de Funcionamento

1. **Menu Inicial**
   - Login
   - Cadastro de novo usuário
   - Sair

2. **Após Login** (baseado no tipo de usuário)
   - **Funcionário:** Apenas consultar produtos
   - **Gerente:** Consultar, cadastrar e atualizar estoque
   - **Admin:** Acesso total + gerenciamento de usuários

3. **Menu de Administração** (somente para Admin)
   - Listar usuários
   - Cadastrar novo usuário
   - Remover usuários
   - Atribuir tipos de usuário

---

## 💡 Como Usar

### Login
```bash
node app.js
# Escolha opção 1 - Login
# Email: admin@loja.com
# Senha: 123456
```

### Criar Novo Usuário (Admin)
```bash
# No menu inicial, escolha opção 2
# Preencha os dados:
# - Email
# - Senha
# - Nome completo
# - Tipo (1=Funcionário, 2=Gerente, 3=Admin)
```

### Gerenciar Usuários (Admin)
```bash
# Após login como Admin
# Escolha opção 5 - Gerenciar usuários
# - Listar: Ver todos os usuários
# - Cadastrar: Criar novo usuário
# - Remover: Deletar usuário existente
```

---

## 🔒 Segurança

### ⚠️ Questões Importantes (Melhorias Futuras)

1. **Senhas em Texto Plano:** 
   - Implementar hash com bcrypt
   - Adicionar salt nas senhas

2. **Tokens JWT:**
   - Implementar autenticação via JWT
   - Sessões com validade de tempo

3. **Validações:**
   - Implementar rate limiting para login
   - Validar força de senha
   - Confirmar email antes de ativar

4. **Auditoria:**
   - Registrar todas as ações em logs
   - Rastrear mudanças de dados

---

## 📝 Exemplo de SQL para Criar Admin Secundário

```sql
INSERT INTO usuarios (email, senha, nome, tipo) 
VALUES ('gerente@loja.com', 'senha123', 'João Gerente', 'gerente');

INSERT INTO usuarios (email, senha, nome, tipo) 
VALUES ('funcionario@loja.com', 'senha123', 'Maria Funcionária', 'funcionario');
```

---

## 🐛 Troubleshooting

**Erro: "Nenhuma conexão com banco de dados"**
- Verifique se o PostgreSQL está rodando
- Confirme as credenciais em `banco/db.js`

**Erro: "Tabela não existe"**
- Execute o script `banco/setup.sql`

**Erro: "Email ou senha incorretos"**
- Verifique o email e senha
- Certifique-se de que o usuário está criado

---

## 📞 Suporte

Para dúvidas sobre o sistema, revise os arquivos de comentários no código ou consulte a documentação do PostgreSQL.

import promptSync from 'prompt-sync';
import { login } from './auth.js';
import { cadastrarUsuario, listarUsuarios, removerUsuario } from './users.js';
import { 
    listarItensAutenticado, 
    cadastrarItemAutenticado, 
    atualizarEstoqueAutenticado, 
    removerItemAutenticado 
} from './produtosAutenticado.js';

const prompt = promptSync();

async function menuAdmin(usuario) {
    let rodandoAdmin = true;

    while (rodandoAdmin) {
        console.log('\n╔════════════════════════════════════════╗');
        console.log('║           MENU ADMINISTRATIVO          ║');
        console.log('║      (Usuário: ' + usuario.nome.substring(0, 21).padEnd(21) + ')║');
        console.log('╠════════════════════════════════════════╣');
        console.log('║  1 - Ver itens da loja                 ║');
        console.log('║  2 - Cadastrar novo item               ║');
        console.log('║  3 - Atualizar estoque                 ║');
        console.log('║  4 - Remover item                      ║');
        console.log('║  5 - Gerenciar usuários                ║');
        console.log('║  0 - Logout                            ║');
        console.log('╚════════════════════════════════════════╝');

        const opcao = prompt('\nEscolha uma opção: ');

        switch (opcao) {
            case '1': await listarItensAutenticado(usuario);       break;
            case '2': await cadastrarItemAutenticado(usuario);     break;
            case '3': await atualizarEstoqueAutenticado(usuario);  break;
            case '4': await removerItemAutenticado(usuario);       break;
            case '5': await menuGerenciarUsuarios();               break;
            case '0':
                rodandoAdmin = false;
                console.log('\n👋 Logout realizado com sucesso!\n');
                break;
            default:
                console.log('❌ Opção inválida. Tente novamente.');
        }
    }
}

async function menuGerenciarUsuarios() {
    let rodandoGerencia = true;

    while (rodandoGerencia) {
        console.log('\n╔════════════════════════════════════════╗');
        console.log('║        GERENCIAMENTO DE USUÁRIOS       ║');
        console.log('╠════════════════════════════════════════╣');
        console.log('║  1 - Listar usuários                   ║');
        console.log('║  2 - Cadastrar novo usuário            ║');
        console.log('║  3 - Remover usuário                   ║');
        console.log('║  0 - Voltar                            ║');
        console.log('╚════════════════════════════════════════╝');

        const opcao = prompt('\nEscolha uma opção: ');

        switch (opcao) {
            case '1': await listarUsuarios();      break;
            case '2': await cadastrarUsuario();    break;
            case '3': await removerUsuario();      break;
            case '0':
                rodandoGerencia = false;
                break;
            default:
                console.log('❌ Opção inválida. Tente novamente.');
        }
    }
}

async function menuGerente(usuario) {
    let rodandoGerente = true;

    while (rodandoGerente) {
        console.log('\n╔════════════════════════════════════════╗');
        console.log('║        MENU DO GERENTE                 ║');
        console.log('║      (Usuário: ' + usuario.nome.substring(0, 21).padEnd(21) + ')║');
        console.log('╠════════════════════════════════════════╣');
        console.log('║  1 - Ver itens da loja                 ║');
        console.log('║  2 - Cadastrar novo item               ║');
        console.log('║  3 - Atualizar estoque                 ║');
        console.log('║  0 - Logout                            ║');
        console.log('╚════════════════════════════════════════╝');

        const opcao = prompt('\nEscolha uma opção: ');

        switch (opcao) {
            case '1': await listarItensAutenticado(usuario);       break;
            case '2': await cadastrarItemAutenticado(usuario);     break;
            case '3': await atualizarEstoqueAutenticado(usuario);  break;
            case '0':
                rodandoGerente = false;
                console.log('\n👋 Logout realizado com sucesso!\n');
                break;
            default:
                console.log('❌ Opção inválida. Tente novamente.');
        }
    }
}

async function menuFuncionario(usuario) {
    let rodandoFunc = true;

    while (rodandoFunc) {
        console.log('\n╔════════════════════════════════════════╗');
        console.log('║      MENU DO FUNCIONÁRIO               ║');
        console.log('║      (Usuário: ' + usuario.nome.substring(0, 21).padEnd(21) + ')║');
        console.log('╠════════════════════════════════════════╣');
        console.log('║  1 - Ver itens da loja                 ║');
        console.log('║  0 - Logout                            ║');
        console.log('╚════════════════════════════════════════╝');

        const opcao = prompt('\nEscolha uma opção: ');

        switch (opcao) {
            case '1': await listarItensAutenticado(usuario);       break;
            case '0':
                rodandoFunc = false;
                console.log('\n👋 Logout realizado com sucesso!\n');
                break;
            default:
                console.log('❌ Opção inválida. Tente novamente.');
        }
    }
}

export async function menu() {
    let rodando = true;

    console.log('\n╔════════════════════════════════════════╗');
    console.log('║     LOJA DE PRODUTOS DE LIMPEZA        ║');
    console.log('║        Sistema de Autenticação         ║');
    console.log('╚════════════════════════════════════════╝\n');

    while (rodando) {
        console.log('\n╔════════════════════════════════════════╗');
        console.log('║          MENU INICIAL                  ║');
        console.log('╠════════════════════════════════════════╣');
        console.log('║  1 - Login                             ║');
        console.log('║  2 - Cadastrar novo usuário            ║');
        console.log('║  0 - Sair                              ║');
        console.log('╚════════════════════════════════════════╝');

        const opcao = prompt('\nEscolha uma opção: ');

        switch (opcao) {
            case '1': {
                const usuario = await login();
                if (usuario) {
                    if (usuario.tipo === 'admin') {
                        await menuAdmin(usuario);
                    } else if (usuario.tipo === 'gerente') {
                        await menuGerente(usuario);
                    } else if (usuario.tipo === 'funcionario') {
                        await menuFuncionario(usuario);
                    }
                }
                break;
            }
            case '2': 
                await cadastrarUsuario(); 
                break;
            case '0':
                rodando = false;
                console.log('\n👋 Até a próxima!\n');
                break;
            default:
                console.log('❌ Opção inválida. Tente novamente.');
        }
    }
}

import { Client } from 'pg';

// Criamos uma função que retorna um client novo
export function criarCliente() {
    return new Client({
        host:     'localhost', 
        port:     5432,        
        user:     'postgres',  
        password: 'root', 
        database: 'almoxarifado' 
    });
}

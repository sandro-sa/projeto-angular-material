import { Endereco } from "./endereco";

export class Cliente {
    id?: string;
    nome?: string;
    cpf?: string;
    email?: string;
    dataNascimento?: string;
    endereco : Endereco = new Endereco();

    static newCliente(){
        const cliente = new Cliente();
        cliente.id = crypto.randomUUID();
        return cliente;
    }
}
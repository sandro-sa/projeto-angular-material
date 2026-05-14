import { Injectable } from '@angular/core';
import { Cliente } from '../cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  static CLIENTES_REPOSITORIES  = "_CLIENTES"

  constructor(){}

  salvar(cliente: Cliente){
    console.log("Cliente chegou:", cliente)
    const storage = this.getStorage()
    this.emailOrCpfExist(cliente);
    storage.push(cliente);
    localStorage.setItem(ClienteService.CLIENTES_REPOSITORIES, JSON.stringify(storage));
      
  }

  emailOrCpfExist(cliente: Cliente){
    const storage = this.getStorage();
    const cpf = storage.some(c => c.cpf == cliente.cpf);
    if(cpf){
      throw new Error("CPF já cadastrado");
    }

     const email = storage.some(c => c.email == cliente.email);
    if(email){
      throw new Error("E-mail já cadastrado");
    }

  }

  getStorage() :Cliente[] {

    const clienteRepositories = localStorage.getItem(ClienteService.CLIENTES_REPOSITORIES);

    if(clienteRepositories){
      const clientes: Cliente [] = JSON.parse(clienteRepositories);
      return clientes;
    }

    const clientes: Cliente [] = [];
    localStorage.setItem(ClienteService.CLIENTES_REPOSITORIES, JSON.stringify(clientes))
    return clientes;

  }

}

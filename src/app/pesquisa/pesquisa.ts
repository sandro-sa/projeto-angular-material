import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../services/cliente-service';
import { Cliente } from '../cadastro/cliente';

@Component({
  selector: 'app-pesquisa',
  imports: [MatInputModule, MatCardModule, MatIconModule, FormsModule, MatTableModule, RouterLink, MatButtonModule],
  templateUrl: './pesquisa.html',
  styleUrl: './pesquisa.scss',
})
export class Pesquisa implements OnInit {

  nomePesquisa: string = '';
  listaClientes: Cliente[] = [];

  constructor(private service: ClienteService){}

  submitPesquisa(){
    this.listaClientes = this.service.searchClientes(this.nomePesquisa)
    console.table(this.listaClientes)
  }

  ngOnInit(): void {
    this.listaClientes = this.service.searchClientes('')
    console.table(this.listaClientes)
  }
}

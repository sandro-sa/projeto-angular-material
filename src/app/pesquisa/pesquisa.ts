import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { ClienteService } from '../services/cliente-service';
import { Cliente } from '../cadastro/cliente';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H'},
  {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He'},
  {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li'},
  {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be'},
  {position: 5, name: 'Boron', weight: 10.811, symbol: 'B'},
  {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C'},
  {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
  {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
  {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
  {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
];

@Component({
  selector: 'app-pesquisa',
  imports: [MatInputModule, MatCardModule, MatIconModule, FormsModule, MatTableModule, RouterLink, MatButtonModule],
  templateUrl: './pesquisa.html',
  styleUrl: './pesquisa.scss',
})
export class Pesquisa implements OnInit {

  nomePesquisa: string = '';
  listaClientes: Cliente[] = [];
  displayedColumns: string[] = ['ID', 'Nome', 'E-mail', 'Data Nascimento',  'Ações'];


  constructor(private service: ClienteService, private router: Router ){}

  submitPesquisa(){
    this.listaClientes = this.service.searchClientes(this.nomePesquisa)
    console.table(this.listaClientes)
  }

  showEdit(id: string){
    this.router.navigate(['/cadastro'], {queryParams: {"id": id}})
  }

  showDelete(id: string){
    this.service.destroy(id);
    this.ngOnInit()
  }

  ngOnInit(): void {
    this.listaClientes = this.service.searchClientes('')
    console.table(this.listaClientes)
  }
}

import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTable, MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { ClienteService } from '../services/cliente-service';
import { Cliente } from '../cadastro/cliente';
import Swal from 'sweetalert2'
import { NgxMaskPipe } from 'ngx-mask';
import { SlicePipe } from '@angular/common';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

@Component({
  selector: 'app-pesquisa',
  imports: [ MatInputModule, 
    MatCardModule, 
    MatIconModule, 
    FormsModule, 
    MatTableModule, 
    RouterLink, 
    MatButtonModule,
    NgxMaskPipe,
    SlicePipe


],
  templateUrl: './pesquisa.html',
  styleUrl: './pesquisa.scss',
})
export class Pesquisa implements OnInit {

  @ViewChild(MatTable) table!: MatTable<Cliente>;
  nomePesquisa: string = '';
  dataSource = new MatTableDataSource<Cliente>([]);
  displayedColumns: string[] = ['ID', 'Nome','CPF', 'E-mail', 'Data Nascimento','Localidade', 'Ações'];


  constructor(private service: ClienteService, private router: Router) { }

  ngOnInit(): void {
    this.getClientes()
  }

  getClientes(): void {
    const clientes = this.service.searchClientes('');
    this.dataSource.data = clientes;
  }

  submitPesquisa(): void {
    const clientes = this.service.searchClientes(this.nomePesquisa);

    this.dataSource.data = clientes;
  }

  showEdit(id: string) {
    this.router.navigate(['/cadastro'], { queryParams: { "id": id } })
  }

  async showDelete(id: string): Promise<void> {
    try {
      const result = await Swal.fire({
        title: 'Tem certeza?',
        text: 'Essa ação não poderá ser desfeita!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, deletar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d'
      });

      if (!result.isConfirmed) {
        return;
      }

      const deletou = this.service.destroy(id);

      if (!deletou) {
        await Swal.fire({
          title: 'Erro',
          text: 'Cliente não encontrado.',
          icon: 'error'
        });

        return;
      }

      this.dataSource.data = this.dataSource.data.filter(
        cliente => cliente.id !== id
      );

      await Swal.fire({
        title: 'Deletado!',
        text: 'Cliente removido com sucesso.',
        icon: 'success'
      });

    } catch (error) {
      await Swal.fire({
        title: 'Erro inesperado',
        text: 'Não foi possível deletar o cliente.',
        icon: 'error'
      });
    }
  }
}

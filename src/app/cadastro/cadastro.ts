import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from "@angular/router";
import { Cliente } from './cliente';

@Component({
	selector: 'app-cadastro',
	imports: [
	MatCardModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
	MatButtonModule,
    RouterLink
],
	templateUrl: './cadastro.html',
	styleUrl: './cadastro.scss',
})
export class Cadastro {

	cliente: Cliente = Cliente.newCliente();

	submitForm(){
		console.log("Dados do cliente", this.cliente)
	}
 }

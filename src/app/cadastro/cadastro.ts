import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from "@angular/router";
import { Cliente } from './cliente';
import { ClienteService } from '../services/cliente-service';
import { AppAlert } from '../shared/components/app-alert/app-alert';

@Component({
	selector: 'app-cadastro',
	imports: [
	MatCardModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
	MatButtonModule,
    RouterLink,
	AppAlert
],
	templateUrl: './cadastro.html',
	styleUrl: './cadastro.scss',
})
export class Cadastro {

	mensagemErro: string = '';
	mensagemSucesso: string = '';

	constructor(private service: ClienteService){}

	cliente: Cliente = Cliente.newCliente();

	submitForm(){

		this.mensagemErro = '';
		this.mensagemSucesso = '';

		try {
			console.log('Dados do cliente', this.cliente);

			this.service.salvar(this.cliente);

			this.mensagemSucesso = 'Cliente cadastrado com sucesso!'

		} catch (error: any) {
			this.mensagemErro = error.message;
		}

	}
 }

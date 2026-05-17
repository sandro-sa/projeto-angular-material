import { Component, OnInit, Query } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { Cliente } from './cliente';
import { ClienteService } from '../services/cliente-service';
import { AppAlert } from '../shared/components/app-alert/app-alert';
import { NgxMaskDirective } from 'ngx-mask';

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
	AppAlert,
	NgxMaskDirective
],
	templateUrl: './cadastro.html',
	styleUrl: './cadastro.scss',
})
export class Cadastro implements OnInit {

	mensagemErro: string = '';
	mensagemSucesso: string = '';
	edit:boolean = false;

	constructor(private service: ClienteService, private route: ActivatedRoute, private router: Router){}

	cliente: Cliente = Cliente.newCliente();

	submitForm(frm: NgForm){

		this.mensagemErro = '';
		this.mensagemSucesso = '';

		try {
			if(!this.edit){
				this.service.salvar(this.cliente);
				this.mensagemSucesso = 'Cliente cadastrado com sucesso!'
				this.cliente = Cliente.newCliente();

			}else{
				this.service.update(this.cliente);
				this.mensagemSucesso = 'Cliente atualizado com sucesso!'
				setTimeout(()=>{
					this.router.navigate(['/pesquisa'])
				},3000)
			}
			frm.resetForm();

		} catch (error: any) {
			this.mensagemErro = error.message;
		}

	}
		showDelete(id: string){
			this.service.destroy(id);
		}

	ngOnInit(): void {
		this.route.queryParamMap.subscribe((query: any) => {
			const params = query['params']
			console.log(query)
			const id = params.id
			if(id){
				let existCliente = this.service.getClienteForId(id);
				if(existCliente){
					this.edit = true;
					this.cliente = existCliente;
				}
			}
		})
	}
 }

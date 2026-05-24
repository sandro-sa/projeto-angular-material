import { Component, OnInit, ChangeDetectorRef} from '@angular/core';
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
import { Estado, Municipio } from '../interfaces/brasilapi.models';
import { BrasilapiService } from '../services/brasilapi-service';
import { Endereco } from './endereco';
import { MatSelectModule } from '@angular/material/select';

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
	NgxMaskDirective,
	MatSelectModule
],
	templateUrl: './cadastro.html',
	styleUrl: './cadastro.scss',
})
export class Cadastro implements OnInit {

	mensagemErro: string = '';
	mensagemSucesso: string = '';
	edit:boolean = false;
	estados: Estado[] = [];
	municipios: Municipio[] = [];
	cliente: Cliente = Cliente.newCliente();
	constructor(
			private service: ClienteService, 
			private route: ActivatedRoute,
			private brasiapiService: BrasilapiService,
			private cdr: ChangeDetectorRef,
			private router: Router
		){}

	ngOnInit(): void {
		this.brasiapiService.getEstados().subscribe({
			next: listaDeEstados => {
				console.log("Estados: ", listaDeEstados)
				this.estados = listaDeEstados
				const id = this.route.snapshot.queryParamMap.get('id')
				if(id){
					this.carregarClienteParaEdicao(id)
				}
				this.cdr.detectChanges();
			},
			error: erro => console.log("Erro ao lista estados:",erro)
		})
	}

	
	compareUF = (a?: string, b?: string) => {
		return a === b;
	}

	onUfChange(uf: string){
		this.cliente.endereco.municipio = undefined;
		this.carregarMunicipios(uf);
	}

	carregarMunicipios(uf: string){
		if(!uf){
			this.municipios = [];
			return;
		}

		this.brasiapiService.getMunicipios(uf).subscribe({
			next: listaDeMunicipios => {
				this.municipios = listaDeMunicipios;
				this.cdr.detectChanges();
			},
			error: erro => console.log("Erro ao lista munícipios:", erro)
		})

	}

	carregarClienteParaEdicao(id: string): void{
		const existCliente = this.service.getClienteForId(id);
		if(!existCliente){
			return;
		}
		this.edit = true;

		this.cliente = {
			...existCliente,
			endereco: existCliente.endereco ?? new Endereco()
		}

		if(this.cliente.endereco.uf){
			this.cliente.endereco.uf = this.cliente.endereco.uf.trim().toUpperCase();

			const estadoEncontrado = this.estados.find( estado => 
				estado.sigla === this.cliente.endereco.uf || 
				estado.nome.toUpperCase() === this.cliente.endereco.uf
			)

			if(estadoEncontrado){
				this.cliente.endereco.uf= estadoEncontrado.sigla
			}

			this.carregarMunicipios(this.cliente.endereco.uf);
		}

		setTimeout(() => {
			this.cdr.detectChanges();
		})
		
	}

	submitForm(frm: NgForm){

		this.mensagemErro = '';
		this.mensagemSucesso = '';

		try {
			if(!this.edit){
				this.service.salvar(this.cliente);
				this.mensagemSucesso = 'Cliente cadastrado com sucesso!'
				this.cliente = Cliente.newCliente();
				frm.resetForm();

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
 }

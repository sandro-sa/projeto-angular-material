import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estado, Municipio } from '../interfaces/brasilapi.models';

@Injectable({
  providedIn: 'root',
})
export class BrasilapiService {

  baseUrl: string = 'https://brasilapi.com.br/api/'

  constructor(private http: HttpClient){}
  
  getEstados(): Observable<Estado[]>{
    return this.http.get<Estado[]>(this.baseUrl + 'ibge/uf/v1')
  }
  getMunicipios(uf: string): Observable<Municipio[]>{
    const path = `ibge/municipios/v1/${uf}`;
    return this.http.get<Municipio[]>(this.baseUrl + path)
  }

  
}

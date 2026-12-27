import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { Portfolio } from './portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {

  // Una sola petición compartida por todos los componentes
  private datos$ = this.http.get<Portfolio>('assets/data/data.json').pipe(shareReplay(1));

  constructor(private http: HttpClient) { }

  obtenerDatos(): Observable<Portfolio> {
    return this.datos$;
  }
}

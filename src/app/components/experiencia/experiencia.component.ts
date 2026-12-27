import { Component } from '@angular/core';
import { PortfolioService } from 'src/app/servicios/portfolio.service';

@Component({
  selector: 'app-experiencia',
  templateUrl: './experiencia.component.html',
  styleUrls: ['./experiencia.component.css']
})
export class ExperienciaComponent {

  datos$ = this.datosPortfolio.obtenerDatos();

  constructor(private datosPortfolio: PortfolioService) { }
}

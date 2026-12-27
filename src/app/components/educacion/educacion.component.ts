import { Component } from '@angular/core';
import { PortfolioService } from 'src/app/servicios/portfolio.service';

@Component({
  selector: 'app-educacion',
  templateUrl: './educacion.component.html',
  styleUrls: ['./educacion.component.css']
})
export class EducacionComponent {

  datos$ = this.datosPortfolio.obtenerDatos();

  constructor(private datosPortfolio: PortfolioService) { }
}

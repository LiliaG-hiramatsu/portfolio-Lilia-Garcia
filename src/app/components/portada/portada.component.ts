import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { resolverBrazo } from './cinematica';

const BASE = { x: 300, y: 440 };
const SUAVIZADO = 0.09;

@Component({
  selector: 'app-portada',
  templateUrl: './portada.component.html',
  styleUrls: ['./portada.component.css']
})
export class PortadaComponent implements AfterViewInit, OnDestroy {

  @ViewChild('escena') escena!: ElementRef<SVGSVGElement>;
  @ViewChild('objetivo') objetivo!: ElementRef<SVGGElement>;
  @ViewChild('brazo') brazo!: ElementRef<SVGGElement>;
  @ViewChild('antebrazo') antebrazo!: ElementRef<SVGGElement>;
  @ViewChild('lecturaHombro') lecturaHombro!: ElementRef<SVGTSpanElement>;
  @ViewChild('lecturaCodo') lecturaCodo!: ElementRef<SVGTSpanElement>;

  private punto = { x: 500, y: 220 };
  private angulos = resolverBrazo(this.punto.x - BASE.x, BASE.y - this.punto.y);
  private cuadro = 0;

  constructor(private zone: NgZone) { }

  ngAfterViewInit(): void {
    this.dibujar();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    // Fuera de Angular: mover el puntero no debe disparar detección de cambios
    this.zone.runOutsideAngular(() => window.addEventListener('pointermove', this.seguir, { passive: true }));
  }

  ngOnDestroy(): void {
    window.removeEventListener('pointermove', this.seguir);
    cancelAnimationFrame(this.cuadro);
  }

  private seguir = (e: PointerEvent): void => {
    const svg = this.escena.nativeElement;
    const caja = svg.getBoundingClientRect();
    const matriz = svg.getScreenCTM();
    if (!matriz || caja.bottom < 0) { return; }
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matriz.inverse());
    this.punto = {
      x: Math.min(610, Math.max(30, p.x)),
      y: Math.min(400, Math.max(30, p.y))
    };
    if (!this.cuadro) { this.cuadro = requestAnimationFrame(this.animar); }
  };

  private animar = (): void => {
    const meta = resolverBrazo(this.punto.x - BASE.x, BASE.y - this.punto.y);
    const dh = meta.hombro - this.angulos.hombro;
    const dc = meta.codo - this.angulos.codo;
    this.angulos = {
      hombro: this.angulos.hombro + dh * SUAVIZADO,
      codo: this.angulos.codo + dc * SUAVIZADO
    };
    this.dibujar();
    // El bucle se detiene solo cuando el brazo llega al objetivo
    this.cuadro = Math.abs(dh) + Math.abs(dc) > 0.1 ? requestAnimationFrame(this.animar) : 0;
  };

  private dibujar(): void {
    const { hombro, codo } = this.angulos;
    this.objetivo.nativeElement.setAttribute('transform', `translate(${this.punto.x} ${this.punto.y})`);
    this.brazo.nativeElement.setAttribute('transform', `rotate(${hombro})`);
    this.antebrazo.nativeElement.setAttribute('transform', `rotate(${codo})`);
    this.lecturaHombro.nativeElement.textContent = `${Math.round(hombro)}°`;
    this.lecturaCodo.nativeElement.textContent = `${Math.round(codo)}°`;
  }
}

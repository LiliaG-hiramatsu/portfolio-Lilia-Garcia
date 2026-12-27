import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import datos from '../assets/data/data.json';
import { AppModule } from './app.module';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('should render every section from a single data request', () => {
    TestBed.configureTestingModule({
      imports: [AppModule, RouterTestingModule, HttpClientTestingModule]
    });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('assets/data/data.json').flush(datos);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.projects article').length).toBe(datos.proyectos.length);
    expect(el.querySelectorAll('.experience article').length).toBe(datos.experiencia.length);
    expect(el.querySelectorAll('.degrees article').length).toBe(datos.educacion.length);
    expect(el.querySelectorAll('.course').length).toBe(datos.cursos.length);
    expect(el.querySelectorAll('.skills dt').length).toBe(datos.skills.length);
    el.querySelectorAll('.nav a').forEach(a =>
      expect(el.querySelector(a.getAttribute('href')!)).withContext(a.outerHTML).toBeTruthy());
  });
});

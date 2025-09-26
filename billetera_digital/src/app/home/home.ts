import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  imports: [ FormsModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  numero1: number = 0; 
  numero2: number = 0; 
  resultado: number = 0;

  seccionActiva: string = 'ingresos';

  
  sumar() {
    this.resultado = this.numero1 - this.numero2;
  }


  mostrarSeccion(seccion: string) {
    this.seccionActiva = seccion;
  }
}

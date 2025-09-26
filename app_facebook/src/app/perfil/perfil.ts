import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  fechaPublicacion: Date;
  likes: number;
  comentarios: string[];
  reaccion: {
    tipo: string;
    icono: string;
    label: string;
  } | null;
}

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class PerfilComponent {
  constructor(private router: Router) {}


  irSaldo() {
    this.router.navigate(['/muro']);
  }
  // Simulación de usuario logueado
  usuario = {
    nombre: 'Sofía',
    avatar: 'https://images.icon-icons.com/3150/PNG/512/user_profile_female_icon_192701.png'
  };

  // Simulación de publicaciones (en realidad esto debería venir de un servicio global o backend)
  publicaciones: Producto[] = [
    {
      id: 1,
      nombre: 'Sofía',
      descripcion: 'Cochecito plegable muy cómodo',
      precio: 250,
      imagen: 'https://via.placeholder.com/600x400',
      fechaPublicacion: new Date(),
      likes: 2,
      comentarios: ['¡Genial!', '¿Está disponible?'],
      reaccion: {
        tipo: 'me-encanta',
        icono: 'assets/reacciones/bebe-corazon.png',
        label: 'Me encanta'
      }
    },
    {
      id: 2,
      nombre: 'Pedro',
      descripcion: 'Ropa para bebé en excelente estado',
      precio: 50,
      imagen: 'https://via.placeholder.com/600x400',
      fechaPublicacion: new Date(),
      likes: 0,
      comentarios: [],
      reaccion: null
    },
    {
      id: 3,
      nombre: 'Sofía',
      descripcion: 'Vendo cuna casi nueva',
      precio: 150,
      imagen: 'https://via.placeholder.com/600x400',
      fechaPublicacion: new Date(),
      likes: 5,
      comentarios: ['¡Linda!', '¿Medidas?'],
      reaccion: {
        tipo: 'triste',
        icono: 'assets/reacciones/bebe-triste.png',
        label: 'Me entristece'
      }
    }
  ];

  // Filtrar publicaciones del usuario logueado
  get publicacionesUsuario() {
    return this.publicaciones.filter(p => p.nombre === this.usuario.nombre);
  }
}

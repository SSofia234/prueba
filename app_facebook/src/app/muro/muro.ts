import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Reaccion {
  tipo: string;
  icono: string;
  label: string;
}

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  fechaPublicacion: Date;
  comentarios: string[];
  reaccion: Reaccion | null;
}

@Component({
  selector: 'app-muro',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule],
  templateUrl: './muro.html',
  styleUrls: ['./muro.css']
})
export class MuroComponent {

  constructor(private router: Router) {}

  irSaldo() {
    this.router.navigate(['/muro']);
  }

  irPerfil() {
    this.router.navigate(['/perfil']);
  }

  cerrarSesion() {
    this.router.navigate(['/login']); // Redirige al login
  }

  // Simulación de usuario logueado
  usuario = {
    nombre: 'Sofía',
    avatar: 'https://images.icon-icons.com/3150/PNG/512/user_profile_female_icon_192701.png'
  };

  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Marta',
      descripcion: 'Corral Cuna 3 EN 1 Miami Happy Baby',
      precio: 250,
      imagen: 'https://babymania.com.co/wp-content/uploads/2025/03/37ebc1ce-2ca2-4ab2-b8a4-f33af113c9b4-miami_rosa7-400x400.jpeg',
      fechaPublicacion: new Date(),
      comentarios: [''],
      reaccion: null
    },
    {
      id: 2,
      nombre: 'Mario',
      descripcion: 'Paquete de 50 pañales absorbentes',
      precio: 20,
      imagen: 'https://images.ctfassets.net/2ly8a1n15gva/1hFVZs3MZWdESAOIwVc0SD/a15a918fed47537c1f00020c8ff084e1/ALOE_X50_FRONTAL_512x300.png?w=512&h=300&q=100&fm=webp&bg=transparent',
      fechaPublicacion: new Date(),
      comentarios: [],
      reaccion: null
    }
  ];

  nuevoTexto: string = '';
  nuevaImagen: string = '';
  selectedImage: string | null = null;

  publicar() {
    if (!this.nuevoTexto.trim()) return;

    this.productos.unshift({
      id: this.productos.length + 1,
      nombre: this.usuario.nombre,
      descripcion: this.nuevoTexto,
      precio: 0,
      imagen: this.nuevaImagen || 'https://via.placeholder.com/600x400',
      fechaPublicacion: new Date(),
      comentarios: [],
      reaccion: null
    });

    this.nuevoTexto = '';
    this.nuevaImagen = '';
  }

  seleccionarReaccion(producto: Producto, reaccion: Reaccion) {
    producto.reaccion = reaccion;
  }

  abrirImagen(imagen: string) {
    this.selectedImage = imagen;
  }

  cerrarImagen() {
    this.selectedImage = null;
  }

  agregarComentario(producto: Producto, comentarioInput: HTMLInputElement) {
    const texto = comentarioInput.value.trim();
    if (texto) {
      producto.comentarios.push(texto);
      comentarioInput.value = '';
    }
  }
}

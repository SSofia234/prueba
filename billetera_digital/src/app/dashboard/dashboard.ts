import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
   constructor(private router: Router) {}


   irSaldo() {
    this.router.navigate(['/conocenos']);
  }

  irPerfil() {
    this.router.navigate(['/perfil']);
  }

  irBilletera() {
    this.router.navigate(['/home']);
  }


  cerrarSesion() {
    this.router.navigate(['/login']); // Redirige al login
  }
}

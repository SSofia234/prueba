import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-conocenos',
  templateUrl: './conocenos.html',
  styleUrls: ['./conocenos.css']
})
export class Conocenos implements AfterViewInit {

  ngAfterViewInit(): void {
    // Inicializar el carrusel cuando Angular ya renderizó el DOM
    new Carousel();
  }
}

// Clase del carrusel
class Carousel {
  private slides: HTMLElement;
  private navItems: NodeListOf<HTMLElement>;
  private currentIndex: number;
  private autoSlideInterval: number | null;

  constructor() {
    this.slides = document.querySelector('.carousel-slides') as HTMLElement;
    this.navItems = document.querySelectorAll('.nav-item') as NodeListOf<HTMLElement>;
    this.currentIndex = 0;
    this.autoSlideInterval = null;

    this.init();
  }

  private init(): void {
    // Event listeners para los puntos de navegación
    this.navItems.forEach((item: HTMLElement, index: number) => {
      item.addEventListener('click', () => {
        this.goToSlide(index);
        this.resetAutoSlide();
      });
    });

    // Iniciar con el primer slide activo
    if (this.navItems.length > 0) {
      this.navItems[0].style.background = 'rgba(255, 255, 255, 0.9)';
    }

    // Iniciar el cambio automático
    this.startAutoSlide();
  }

  private goToSlide(index: number): void {
    if (index < 0) index = this.navItems.length - 1;
    if (index >= this.navItems.length) index = 0;

    this.slides.style.transform = `translateX(-${index * 100}%)`;
    this.currentIndex = index;

    // Actualizar navegación
    this.navItems.forEach((item: HTMLElement) => {
      item.style.background = 'rgba(255, 255, 255, 0.5)';
    });
    this.navItems[this.currentIndex].style.background = 'rgba(255, 255, 255, 0.9)';
  }

  private startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.goToSlide(this.currentIndex + 1);
    }, 5000) as unknown as number;
  }

  private resetAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.startAutoSlide();
    }
  }
}

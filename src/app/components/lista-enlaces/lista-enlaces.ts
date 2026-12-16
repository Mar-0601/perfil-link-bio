
import { Component } from '@angular/core';
import { BotonEnlace } from '../boton-enlace/boton-enlace';

@Component({
  selector: 'app-lista-enlaces',
  standalone: true,
  imports: [BotonEnlace],
  templateUrl: './lista-enlaces.html',
  styleUrl: './lista-enlaces.css'
})
export class ListaEnlaces {

  enlaces = [
    { titulo: 'Mi portfolio', url: 'https://github.com/', icono: '🎨' },
    { titulo: 'Mis proyectos', url: 'https://github.com/', icono: '💻' },
    { titulo: 'LinkedIn', url: 'https://www.linkedin.com/', icono: '💼' },
    { titulo: 'Instagram', url: 'https://www.instagram.com/', icono: '📸' },
    { titulo: 'Mi blog', url: 'https://medium.com/', icono: '✍️' },
    { titulo: 'Contacto', url: 'mailto:hola@ejemplo.com', icono: '✉️' }
  ];

}

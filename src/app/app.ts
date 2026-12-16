import { Component, signal } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';
import { Destacado } from './components/destacado/destacado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Perfil, ListaEnlaces, Destacado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  temaOscuro = signal(localStorage.getItem('tema') === 'oscuro');

cambiarTema() {
  this.temaOscuro.update(valor => !valor);

  localStorage.setItem(
    'tema',
    this.temaOscuro() ? 'oscuro' : 'claro'
  );
}

  proyecto = {
    titulo: 'RIOT FEST 2027',
    descripcion: 'Diseño y desarrollo de una web promocional para un festival de música rock y punk, utilizando Vue 3 y Tailwind CSS.',
    imagen: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1000',
    url: 'https://github.com/Mar-0601/festival-punk'
  };
}

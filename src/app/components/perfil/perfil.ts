
import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {

  nombre = 'Alex Rivera';
  usuario = '@alexrivera';
  biografia = 'Diseño, creatividad y desarrollo web. Creando nuevas ideas y compartiendo proyectos.';
  foto = 'https://i.pravatar.cc/300?img=12';
  redesSociales = [
  { nombre: 'GitHub', icono: 'GH', url: 'https://github.com/' },
  { nombre: 'LinkedIn', icono: 'in', url: 'https://www.linkedin.com/' },
  { nombre: 'Instagram', icono: '◎', url: 'https://www.instagram.com/' }
];

}

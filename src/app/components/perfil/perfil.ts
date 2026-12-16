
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

}

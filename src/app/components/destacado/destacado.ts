
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-destacado',
  standalone: true,
  imports: [],
  templateUrl: './destacado.html',
  styleUrl: './destacado.css'
})
export class Destacado {

  titulo = input.required<string>();
  descripcion = input.required<string>();
  imagen = input.required<string>();
  url = input.required<string>();

}


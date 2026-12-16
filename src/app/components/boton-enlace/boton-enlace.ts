
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-boton-enlace',
  standalone: true,
  imports: [],
  templateUrl: './boton-enlace.html',
  styleUrl: './boton-enlace.css'
})
export class BotonEnlace {

  titulo = input.required<string>();
  url = input.required<string>();
  icono = input<string>('🔗');

}

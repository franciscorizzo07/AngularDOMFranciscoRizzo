import { AfterViewInit, Component } from '@angular/core';
import { mostrarOpcionsEnDiv } from '../funcions.js';

@Component({
  imports: [],
  selector: 'app-exercici8',
  styleUrl: './exercici8.css',
  templateUrl: './exercici8.html',
})
export class Exercici8 implements AfterViewInit {
  ngAfterViewInit() {
    mostrarOpcionsEnDiv('salida');
  }
}

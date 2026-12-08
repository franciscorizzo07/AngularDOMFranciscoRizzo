import { Component, AfterViewInit } from '@angular/core';
import { yellowSubmarine, changeSize, countWords, addImage } from './funcions.js';
import { PrimerEx10 } from './primer-ex10/primer-ex10';
import { SegonEx10 } from './segon-ex10/segon-ex10';
import { PrimerEx11 } from './primer-ex11/primer-ex11';
import { Exercici8 } from './exercici8/exercici8';
@Component({
  imports: [PrimerEx10, SegonEx10, PrimerEx11, Exercici8],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  ngAfterViewInit(): void {
    // Ejercicio 1
    let texto = document.getElementById('texto');

    if (texto) {
      texto.innerText = texto.innerText.toUpperCase();
    }

    // Ejercicio 2
    let url = document.getElementById('url');

    if (url) {
      url.innerText = document.URL;
    }

    // Ejercicio 3
    yellowSubmarine('titulo');

    // Ejercicio 4
    changeSize('tabla');

    // Ejercicio 6
    countWords('parrafo');

    // Ejercicio 7
    addImage();
  }
}

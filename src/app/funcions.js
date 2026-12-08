// Ejercicio 3
export function yellowSubmarine(id) {

  let titulo = document.getElementById(id);

  if (titulo) {
    titulo.style.color = "yellow";
  }
}

// Ejercicio 4
export function changeSize(id) {

  let tabla = document.getElementById(id);

  if (tabla) {
    tabla.style.width = "500px";
    tabla.style.height = "200px";
  }
}

// Ejercicio 6
export function countWords(id) {

  let parrafo = document.getElementById(id);
  let resultado = document.getElementById("resultado");

  if (parrafo && resultado) {

    let texto = parrafo.innerText.trim();
    let palabras = texto === "" ? 0 : texto.split(/\s+/).length;

    resultado.innerText = "Número de palabras: " + palabras;
  }
}

// Ejercicio 7
export function addImage() {
  let imagen = document.createElement('img');

  imagen.src = 'imagen.jpg';
  imagen.alt = 'Imagen del ejercicio 7';
  imagen.style.width = '300px';

  let contenedor = document.getElementById('imagen');

  if (contenedor) {
    contenedor.appendChild(imagen);
  }
}

/// EJ 8 - ELOI MORENO

export function mostrarOpcionsEnDiv(idDivSortida) {
  const select = document.getElementById('opcions_llista');
  const divSortida = document.getElementById(idDivSortida);

  let sortida = '';
  for (let opcio of select.options) {
    sortida += opcio.textContent.trim() + ' ';
  }

  divSortida.textContent = sortida
}

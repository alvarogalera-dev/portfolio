var contador = 0;
var elementoContador = document.getElementById('contador');
var botonIncrementar = document.getElementById('incrementar');
var botonDecrementar = document.getElementById('decrementar');
var botonReiniciar = document.getElementById('reiniciar');

        botonIncrementar.onclick = function() {
            contador = contador + 1;
            elementoContador.textContent = contador;
        }

        botonDecrementar.onclick = function() {
            contador = contador - 1;
            elementoContador.textContent = contador;
        }

        botonReiniciar.onclick = function() {
            contador = 0;
            elementoContador.textContent = contador;
        }

var boton = document.getElementById('boton');
var mensaje = document.getElementById('mensaje');

        boton.onclick = function() {
            if (mensaje.classList.contains('oculto')) {
                mensaje.classList.remove('oculto');
                boton.textContent = 'Ocultar mensaje';
            } else {
                mensaje.classList.add('oculto');
                boton.textContent = 'Mostrar mensaje';
            }
        }

var habilidades = document.getElementsByClassName('habilidad');

        for (var i = 0; i < habilidades.length; i++) {
            habilidades[i].onclick = function() {
                if (this.style.backgroundColor === 'rgb(33, 150, 243)') {
                    this.style.backgroundColor = '#4CAF50';
                } else {
                    this.style.backgroundColor = '#2196F3';
                }
            }
        }
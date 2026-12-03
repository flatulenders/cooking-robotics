const demostracion = document.querySelector('[data-demostracion]');
const pulsador = demostracion.querySelector('[data-pulsador]');
const estado = demostracion.querySelector('[data-estado]');

pulsador.addEventListener('click', () => {
    const abierto = demostracion.dataset.abierto === 'false';
    demostracion.dataset.abierto = String(abierto);
    pulsador.setAttribute('aria-pressed', String(abierto));
    estado.textContent = abierto
        ? 'Cajón abierto · LED encendido'
        : 'Cajón cerrado · LED apagado';
});

demostracion.hidden = false;

const catalogo = document.querySelector('#inicio');
const detalle = document.querySelector('#ilujon');
const contenido = document.querySelector('main');
const comprarCatalogo = document.querySelector('#comprar-catalogo');
const comprarProducto = document.querySelector('#comprar-producto');
const avisoCompra = document.querySelector('#aviso-compra');
const tituloProducto = document.querySelector('#titulo-ilujon');

function mostrarVista() {
    const mostrarDetalle = window.location.hash === '#ilujon';
    const volverAlCatalogo = !mostrarDetalle && !detalle.hidden;

    catalogo.hidden = mostrarDetalle;
    detalle.hidden = !mostrarDetalle;
    document.body.classList.toggle('detalle-activo', mostrarDetalle);

    if (mostrarDetalle) {
        contenido.scrollTop = 0;
        tituloProducto.focus();
    } else if (volverAlCatalogo) {
        comprarCatalogo.focus();
    }
}

window.addEventListener('hashchange', mostrarVista);
mostrarVista();

comprarProducto.addEventListener('click', () => {
    avisoCompra.hidden = !avisoCompra.hidden;
    comprarProducto.setAttribute('aria-expanded', String(!avisoCompra.hidden));
});

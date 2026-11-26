'use strict';

// Aqui tengo todas las validaciones del formulario.
// Si el valor esta bien devuelven '' y si esta mal devuelven el texto del error.
// Se llaman igual que lo que pongo en data-validacion en el html.

// letras del dni, van en este orden por el resto de dividir entre 23
const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

// que no este vacio ni tenga solo espacios
export function obligatorio(valor) {
    if (valor.trim() === '') {
        return 'Este campo es obligatorio.';
    }
    return '';
}

// compruebo que sean 8 numeros + letra y que la letra sea la que toca
export function dni(valor) {
    const texto = valor.toUpperCase();

    if (!/^\d{8}[A-Z]$/.test(texto)) {
        return 'El DNI tiene que tener 8 números y una letra.';
    }

    const numero = texto.substring(0, 8);
    const letra = texto[8];

    if (LETRAS_DNI[numero % 23] !== letra) {
        return 'La letra del DNI no es correcta.';
    }
    return '';
}

// solo miro que lleve la @
export function email(valor) {
    if (!valor.includes('@')) {
        return 'El email tiene que contener una arroba (@).';
    }
    return '';
}

// para la segunda contraseña, tiene que ser igual que la primera
export function iguales(valor, otroValor) {
    if (valor !== otroValor) {
        return 'Las contraseñas no coinciden.';
    }
    return '';
}
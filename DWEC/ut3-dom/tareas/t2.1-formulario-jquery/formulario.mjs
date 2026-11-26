'use strict';

// Formulario hecho con jQuery. El $ funciona porque jQuery lo cargo antes en el html.
import * as validaciones from './formulario-validaciones.mjs';

// textos de ayuda de cada campo, uso el id del input como clave
const AYUDAS = {
    nombre: 'Escribe tu nombre.',
    apellidos: 'Escribe tus apellidos.',
    dni: 'Escribe tu DNI: 8 números y la letra.',
    email: 'Escribe tu email. Tiene que tener una arroba (@).',
    password1: 'Escribe tu contraseña.',
    password2: 'Repite la contraseña.'
};

// aqui guardo el campo que esta mal para no dejar salir de el hasta que lo arreglen
let campoBloqueado = null;

$(() => {
    // focusin salta cuando entras en un campo
    $('input, button').on('focusin', onEntrarCampo);

    // focusout cuando sales, solo en los que tienen validacion
    $('[data-validacion]').on('focusout', onSalirCampo);

    $('form').on('submit', onEnviar);
    $('form').on('reset', onLimpiar);
});

//EVENTOS

// al entrar en un campo enseño su ayuda
// si hay un campo con error no hago nada para que se siga viendo el error
function onEntrarCampo(evento) {
    if (campoBloqueado) return;
    mostrarAyuda(AYUDAS[evento.target.id] || '');
}

// al salir valido el campo y si esta mal le vuelvo a poner el foco
function onSalirCampo(evento) {
    // si el que esta mal es otro campo, este no lo valido
    if (campoBloqueado && campoBloqueado !== evento.target) return;

    const campo = $(evento.target);
    const error = validarCampo(campo);

    if (error) {
        mostrarError(campo, error);
        campoBloqueado = evento.target;
        // con el setTimeout porque si no el navegador pasa el foco al siguiente campo igualmente
        setTimeout(() => campo.trigger('focus'), 0);
    } else {
        limpiarError(campo);
        campoBloqueado = null;
    }
}

// al darle a aceptar valido todos los campos
// en cuanto encuentro uno mal no se envia y pongo el foco ahi
function onEnviar(evento) {
    campoBloqueado = null;
    let hayError = false;

    $('[data-validacion]').each(function () {
        const campo = $(this);
        const error = validarCampo(campo);
        campo.removeClass('error');

        if (error) {
            hayError = true;

            if (campo.attr('id') === 'password2') {
                errorContrasenas();
            } else {
                mostrarError(campo, error);
                campoBloqueado = this;
                campo.trigger('focus');
            }
            return false; // con return false se para el each
        }
    });

    if (hayError) {
        evento.preventDefault();
    }
}

// boton limpiar: quito los errores y la ayuda
function onLimpiar() {
    campoBloqueado = null;
    $('.error').removeClass('error');
    mostrarAyuda('');
}

//AYUDA Y ERRORES

// escribe el mensaje en el div de abajo, si le paso '' se borra
function mostrarAyuda(mensaje) {
    $('#ayuda p').text(mensaje);
}

// pongo el campo en rojo y el error en el mismo sitio que la ayuda
function mostrarError(campo, mensaje) {
    campo.addClass('error');
    $('#ayuda p').text(mensaje);
}

// quito el rojo y borro el mensaje
function limpiarError(campo) {
    campo.removeClass('error');
    $('#ayuda p').text('');
}

//VALIDACION

// cojo las validaciones del data-validacion (van separadas por comas)
// y las voy pasando, devuelvo el primer error que salga o '' si todo bien
function validarCampo(campo) {
    const nombres = campo.attr('data-validacion').split(',');

    for (const nombre of nombres) {
        // busco la funcion por su nombre dentro del modulo de validaciones
        // le paso tambien la password1 porque la necesita "iguales" (a las demas les da igual)
        const error = validaciones[nombre](campo.val(), $('#password1').val());
        if (error) {
            return error;
        }
    }
    return '';
}

// cuando al enviar no coinciden las contraseñas, el error va en la primera
// y borro las dos para que las vuelva a escribir
function errorContrasenas() {
    const password1 = $('#password1');

    password1.val('');
    $('#password2').val('').removeClass('error');

    mostrarError(password1, 'Las contraseñas no coinciden. Escríbela otra vez en los dos campos.');
    campoBloqueado = password1[0];
    password1.trigger('focus');
}
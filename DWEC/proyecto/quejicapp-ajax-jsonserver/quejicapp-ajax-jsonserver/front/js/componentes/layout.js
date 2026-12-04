/* ==========================================================================
   Quejicapp · Layout compartido
   Archivo: front/js/componentes/layout.js
   Inyecta la navbar y el sidebar en todas las páginas de la aplicación.
   ========================================================================== */

(function () {
  "use strict";

  var body = document.body;
  if (!body) {
    return;
  }

  var root = (body.dataset.root || ".").replace(/\/+$/, "") || ".";
  var page = body.dataset.page || "dashboard";

  var links = {
    dashboard: root + "/index.html",
    quejas: root + "/front/paginas/quejas.html",
    usuarios: root + "/front/paginas/admin/usuarios.html",
    papelera: root + "/front/paginas/papelera.html",
    perfil: root + "/front/paginas/miPerfil.html",
  };

  function activeClass(name) {
    return page === name ? " active" : "";
  }

  function currentAttr(name) {
    return page === name ? ' aria-current="page"' : "";
  }

  var logoSvg =
    '<svg viewBox="0 0 32 32" role="img" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="qcLogoGradient" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#6366f1"></stop>' +
    '<stop offset="100%" stop-color="#8b5cf6"></stop>' +
    "</linearGradient></defs>" +
    '<path d="M8 4h16a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H15l-6 4.5V23H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z" fill="url(#qcLogoGradient)"></path>' +
    '<rect x="14.5" y="8" width="3" height="8" rx="1.5" fill="#fff"></rect>' +
    '<circle cx="16" cy="19.5" r="1.6" fill="#fff"></circle>' +
    "</svg>";

  var navbar =
    '<header class="qc-navbar">' +
    '<div class="qc-navbar-left">' +
    '<button type="button" class="qc-icon-btn" id="btnSidebar" aria-label="Contraer menú" aria-expanded="true" aria-controls="qcSidebar">' +
    '<i class="bi bi-list" aria-hidden="true"></i>' +
    "</button>" +
    '<a class="qc-brand" href="' +
    links.dashboard +
    '" aria-label="Quejicapp · Ir al dashboard">' +
    '<span class="qc-brand-mark" aria-hidden="true">' +
    logoSvg +
    "</span>" +
    '<span class="qc-brand-text">Quejicapp</span>' +
    "</a>" +
    "</div>" +
    '<div class="qc-navbar-search">' +
    '<i class="bi bi-search" aria-hidden="true"></i>' +
    '<input type="search" id="globalSearch" placeholder="Buscar quejas, usuarios, categorías..." aria-label="Buscar en Quejicapp" autocomplete="off">' +
    '<span class="qc-search-kbd" aria-hidden="true">Ctrl K</span>' +
    "</div>" +
    '<div class="qc-navbar-actions">' +
    '<button type="button" class="qc-icon-btn" data-theme-toggle aria-label="Cambiar a tema oscuro" title="Tema oscuro">' +
    '<i class="bi bi-moon-stars" aria-hidden="true"></i>' +
    "</button>" +
    '<div class="dropdown">' +
    '<button type="button" class="qc-icon-btn" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Notificaciones">' +
    '<i class="bi bi-bell" aria-hidden="true"></i>' +
    '<span class="qc-badge-dot" aria-hidden="true"></span>' +
    "</button>" +
    '<div class="dropdown-menu dropdown-menu-end qc-dropdown">' +
    '<div class="d-flex align-items-center justify-content-between px-2 pt-2 pb-1">' +
    '<strong class="small">Notificaciones</strong>' +
    '<span class="qc-chip qc-chip-neutral">3 nuevas</span>' +
    "</div>" +
    '<a class="qc-notif-item" href="' +
    links.quejas +
    '">' +
    '<span class="qc-notif-icon qc-tone-info"><i class="bi bi-chat-dots" aria-hidden="true"></i></span>' +
    "<div><p><strong>Diego R.</strong> respondió a la queja <strong>#Q-1283</strong>.</p><time>Hace 12 min</time></div>" +
    "</a>" +
    '<a class="qc-notif-item" href="' +
    links.quejas +
    '">' +
    '<span class="qc-notif-icon qc-tone-success"><i class="bi bi-check2-circle" aria-hidden="true"></i></span>' +
    "<div><p>La queja <strong>#Q-1281</strong> se ha marcado como resuelta.</p><time>Hace 1 h</time></div>" +
    "</a>" +
    '<a class="qc-notif-item" href="' +
    links.usuarios +
    '">' +
    '<span class="qc-notif-icon qc-tone-warning"><i class="bi bi-person-plus" aria-hidden="true"></i></span>' +
    "<div><p><strong>Sara P.</strong> se ha unido al equipo de soporte.</p><time>Hace 3 h</time></div>" +
    "</a>" +
    '<a class="qc-notif-footer" href="' +
    links.quejas +
    '">Ver todas las notificaciones</a>' +
    "</div>" +
    "</div>" +
    '<div class="dropdown">' +
    '<button type="button" class="qc-user-chip" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Menú de usuario de Manolo García">' +
    '<span class="qc-avatar" aria-hidden="true">MG</span>' +
    '<span class="qc-user-meta"><strong>Manolo García</strong><small>Administrador</small></span>' +
    '<i class="bi bi-chevron-down" aria-hidden="true"></i>' +
    "</button>" +
    '<div class="dropdown-menu dropdown-menu-end qc-dropdown">' +
    '<div class="qc-dropdown-head">' +
    '<span class="qc-avatar" aria-hidden="true">MG</span>' +
    "<span><strong>Manolo García</strong><small>manolo@quejicapp.com</small></span>" +
    "</div>" +
    "<hr>" +
    '<a class="dropdown-item" href="' +
    links.perfil +
    '"><i class="bi bi-person" aria-hidden="true"></i> Consultar mi perfil</a>' +
    '<button class="dropdown-item" type="button" data-theme-toggle data-theme-menu>' +
    '<i class="bi bi-moon-stars" aria-hidden="true"></i> Tema oscuro' +
    "</button>" +
    '<a class="dropdown-item" href="' +
    links.dashboard +
    '"><i class="bi bi-grid-1x2" aria-hidden="true"></i> Ir al dashboard</a>' +
    "<hr>" +
    '<button class="dropdown-item text-danger" type="button" data-logout>' +
    '<i class="bi bi-box-arrow-right" aria-hidden="true"></i> Cerrar sesión' +
    "</button>" +
    "</div>" +
    "</div>" +
    "</div>" +
    "</header>";

  var sidebar =
    '<aside class="qc-sidebar" id="qcSidebar" aria-label="Menú principal">' +
    '<button type="button" class="qc-icon-btn qc-sidebar-close" id="btnSidebarClose" aria-label="Cerrar menú">' +
    '<i class="bi bi-x-lg" aria-hidden="true"></i>' +
    "</button>" +
    '<nav class="qc-nav" aria-label="Secciones de Quejicapp">' +
    '<p class="qc-nav-label">Principal</p>' +
    '<a class="qc-nav-link' +
    activeClass("dashboard") +
    '" href="' +
    links.dashboard +
    '" data-label="Dashboard"' +
    currentAttr("dashboard") +
    ">" +
    '<i class="bi bi-grid-1x2" aria-hidden="true"></i><span>Dashboard</span>' +
    "</a>" +
    '<p class="qc-nav-label">Gestión</p>' +
    '<a class="qc-nav-link' +
    activeClass("quejas") +
    '" href="' +
    links.quejas +
    '" data-label="Quejas"' +
    currentAttr("quejas") +
    ">" +
    '<i class="bi bi-inbox" aria-hidden="true"></i><span>Quejas</span>' +
    '<span class="qc-nav-badge">24</span>' +
    "</a>" +
    '<a class="qc-nav-link' +
    activeClass("usuarios") +
    '" href="' +
    links.usuarios +
    '" data-label="Usuarios"' +
    currentAttr("usuarios") +
    ">" +
    '<i class="bi bi-people" aria-hidden="true"></i><span>Usuarios</span>' +
    "</a>" +
    '<a class="qc-nav-link' +
    activeClass("papelera") +
    '" href="' +
    links.papelera +
    '" data-label="Papelera"' +
    currentAttr("papelera") +
    ">" +
    '<i class="bi bi-trash3" aria-hidden="true"></i><span>Papelera</span>' +
    "</a>" +
    "</nav>" +
    '<div class="qc-sidebar-footer">' +
    '<a class="qc-nav-link" href="#" data-label="Ajustes" data-demo="La sección de ajustes se implementará más adelante.">' +
    '<i class="bi bi-gear" aria-hidden="true"></i><span>Ajustes</span>' +
    "</a>" +
    '<a class="qc-nav-link" href="#" data-label="Ayuda" data-demo="El centro de ayuda estará disponible próximamente.">' +
    '<i class="bi bi-question-circle" aria-hidden="true"></i><span>Ayuda</span>' +
    "</a>" +
    '<p class="qc-sidebar-version">v0.1 · Mockup</p>' +
    "</div>" +
    "</aside>";

  var navbarMount = document.getElementById("appNavbar");
  var sidebarMount = document.getElementById("appSidebar");

  if (navbarMount) {
    navbarMount.innerHTML = navbar;
  }

  if (sidebarMount) {
    sidebarMount.innerHTML = sidebar;
  }
})();

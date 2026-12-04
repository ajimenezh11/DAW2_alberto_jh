/* ==========================================================================
   Quejicapp · Interacciones de la aplicación
   Archivo: front/js/app.js
   Contenido: tema, sidebar responsive, gráfica del dashboard y avisos.
   ========================================================================== */

(function () {
  "use strict";

  var body = document.body;
  var THEME_KEY = "qc-theme";
  var SIDEBAR_KEY = "qc-sidebar";

  /* ------------------------------------------------------------------------
     Avisos flotantes
     ------------------------------------------------------------------------ */
  function showToast(message, icon) {
    var stack = document.getElementById("qcToasts");
    if (!stack) {
      return;
    }

    var toast = document.createElement("div");
    toast.className = "qc-toast";
    toast.setAttribute("role", "status");

    var iconNode = document.createElement("i");
    iconNode.className = "bi " + (icon || "bi-info-circle");
    iconNode.setAttribute("aria-hidden", "true");

    var textNode = document.createElement("span");
    textNode.textContent = message;

    toast.appendChild(iconNode);
    toast.appendChild(textNode);
    stack.appendChild(toast);

    window.setTimeout(function () {
      toast.classList.add("is-hiding");
      window.setTimeout(function () {
        toast.remove();
      }, 280);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Tema claro / oscuro
     ------------------------------------------------------------------------ */
  function getTheme() {
    return document.documentElement.getAttribute("data-bs-theme") === "dark"
      ? "dark"
      : "light";
  }

  function syncThemeUI() {
    var dark = getTheme() === "dark";

    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      var icon = button.querySelector("i");
      if (icon) {
        icon.className = "bi " + (dark ? "bi-sun" : "bi-moon-stars");
      }
      button.setAttribute(
        "aria-label",
        dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
      );
      button.setAttribute("title", dark ? "Tema claro" : "Tema oscuro");
    });

    var menuButton = document.querySelector("[data-theme-menu]");
    if (menuButton) {
      menuButton.innerHTML =
        '<i class="bi ' +
        (dark ? "bi-sun" : "bi-moon-stars") +
        '" aria-hidden="true"></i> ' +
        (dark ? "Tema claro" : "Tema oscuro");
    }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", dark ? "#0B1020" : "#F5F7FB");
    }
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    document.documentElement.setAttribute("data-qc-theme", theme);

    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* El tema funciona igualmente sin persistencia. */
    }

    syncThemeUI();
    showToast(
      theme === "dark" ? "Tema oscuro activado" : "Tema claro activado",
      theme === "dark" ? "bi-moon-stars" : "bi-sun"
    );
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });
  });

  syncThemeUI();

  /* ------------------------------------------------------------------------
     Sidebar responsive
     ------------------------------------------------------------------------ */
  var collapsedPref = false;

  try {
    collapsedPref = window.localStorage.getItem(SIDEBAR_KEY) === "collapsed";
  } catch (error) {
    collapsedPref = false;
  }

  var lastMode = "";

  function currentMode() {
    if (window.innerWidth < 992) {
      return "mobile";
    }
    if (window.innerWidth < 1200) {
      return "tablet";
    }
    return "desktop";
  }

  function syncSidebarUI() {
    var burger = document.getElementById("btnSidebar");
    if (!burger) {
      return;
    }

    var mobile = window.innerWidth < 992;
    var expanded = mobile
      ? body.classList.contains("sidebar-open")
      : !body.classList.contains("sidebar-collapsed");

    burger.setAttribute("aria-expanded", expanded ? "true" : "false");
    burger.setAttribute(
      "aria-label",
      mobile
        ? expanded
          ? "Cerrar menú"
          : "Abrir menú"
        : expanded
        ? "Contraer menú"
        : "Expandir menú"
    );
  }

  function applyMode(force) {
    var mode = currentMode();

    if (!force && mode === lastMode) {
      return;
    }

    lastMode = mode;

    if (mode === "mobile") {
      body.classList.remove("sidebar-collapsed");
      body.classList.remove("sidebar-open");
    } else if (mode === "tablet") {
      body.classList.add("sidebar-collapsed");
      body.classList.remove("sidebar-open");
    } else {
      body.classList.toggle("sidebar-collapsed", collapsedPref);
      body.classList.remove("sidebar-open");
    }

    syncSidebarUI();
  }

  applyMode(true);

  var burgerButton = document.getElementById("btnSidebar");
  if (burgerButton) {
    burgerButton.addEventListener("click", function () {
      if (window.innerWidth < 992) {
        body.classList.toggle("sidebar-open");
      } else {
        body.classList.toggle("sidebar-collapsed");
        collapsedPref = body.classList.contains("sidebar-collapsed");
        try {
          window.localStorage.setItem(
            SIDEBAR_KEY,
            collapsedPref ? "collapsed" : "expanded"
          );
        } catch (error) {
          /* Sin persistencia, el menú sigue funcionando. */
        }
      }
      syncSidebarUI();
    });
  }

  var closeSidebarButton = document.getElementById("btnSidebarClose");
  if (closeSidebarButton) {
    closeSidebarButton.addEventListener("click", function () {
      body.classList.remove("sidebar-open");
      syncSidebarUI();
    });
  }

  var backdrop = document.getElementById("appBackdrop");
  if (backdrop) {
    backdrop.addEventListener("click", function () {
      body.classList.remove("sidebar-open");
      syncSidebarUI();
    });
  }

  document.querySelectorAll(".qc-sidebar a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 992) {
        body.classList.remove("sidebar-open");
        syncSidebarUI();
      }
    });
  });

  window.addEventListener("resize", function () {
    applyMode(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && body.classList.contains("sidebar-open")) {
      body.classList.remove("sidebar-open");
      syncSidebarUI();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      String(event.key).toLowerCase() === "k"
    ) {
      var search = document.getElementById("globalSearch");
      if (search) {
        event.preventDefault();
        search.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Acciones de demostración
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-demo]").forEach(function (element) {
    element.addEventListener("click", function (event) {
      event.preventDefault();
      showToast(
        element.getAttribute("data-demo") || "Acción de ejemplo del mockup.",
        "bi-info-circle"
      );
    });
  });

  document.querySelectorAll("[data-logout]").forEach(function (button) {
    button.addEventListener("click", function () {
      showToast(
        "Cerrar sesión no está disponible en este mockup.",
        "bi-lock"
      );
    });
  });

  /* ------------------------------------------------------------------------
     Gráfica de evolución de quejas
     ------------------------------------------------------------------------ */
  var chart = document.querySelector("[data-area-chart]");

  if (chart) {
    var SVG_NS = "http://www.w3.org/2000/svg";
    var chartWidth = 760;
    var chartHeight = 280;
    var padding = { top: 18, right: 16, bottom: 36, left: 52 };
    var plotWidth = chartWidth - padding.left - padding.right;
    var plotHeight = chartHeight - padding.top - padding.bottom;

    var chartData = {
      "7d": {
        labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
        received: [42, 58, 49, 72, 64, 88, 76],
        resolved: [30, 44, 40, 55, 52, 70, 68],
        max: 100,
      },
      "30d": {
        labels: ["1 nov", "5 nov", "10 nov", "15 nov", "20 nov", "25 nov", "30 nov"],
        received: [88, 72, 96, 84, 110, 98, 122],
        resolved: [70, 66, 80, 72, 94, 88, 104],
        max: 140,
      },
      "12m": {
        labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
        received: [210, 185, 198, 165, 178, 142, 156, 118, 132, 96, 108, 74],
        resolved: [180, 162, 176, 150, 160, 132, 140, 110, 124, 90, 100, 70],
        max: 240,
      },
    };

    var gridLayer = chart.querySelector("[data-chart-grid]");
    var axisLayer = chart.querySelector("[data-chart-axis]");
    var dotsLayer = chart.querySelector("[data-chart-dots]");
    var areaPath = chart.querySelector("[data-chart-area]");
    var linePath = chart.querySelector("[data-chart-line]");
    var secondLinePath = chart.querySelector("[data-chart-line-2]");
    var activeRange = "12m";

    function svgNode(tag, attributes) {
      var node = document.createElementNS(SVG_NS, tag);
      if (attributes) {
        Object.keys(attributes).forEach(function (key) {
          node.setAttribute(key, attributes[key]);
        });
      }
      return node;
    }

    function smoothPath(points) {
      if (!points.length) {
        return "";
      }

      var path =
        "M " + points[0][0].toFixed(2) + "," + points[0][1].toFixed(2);

      for (var index = 0; index < points.length - 1; index += 1) {
        var previous = points[index - 1] || points[index];
        var current = points[index];
        var next = points[index + 1];
        var afterNext = points[index + 2] || next;

        var control1X = current[0] + (next[0] - previous[0]) / 6;
        var control1Y = current[1] + (next[1] - previous[1]) / 6;
        var control2X = next[0] - (afterNext[0] - current[0]) / 6;
        var control2Y = next[1] - (afterNext[1] - current[1]) / 6;

        path +=
          " C " +
          control1X.toFixed(2) +
          "," +
          control1Y.toFixed(2) +
          " " +
          control2X.toFixed(2) +
          "," +
          control2Y.toFixed(2) +
          " " +
          next[0].toFixed(2) +
          "," +
          next[1].toFixed(2);
      }

      return path;
    }

    function renderChart(range) {
      var data = chartData[range] || chartData["12m"];
      var count = data.labels.length;

      chartWidth = Math.max(Math.round(chart.clientWidth), 260);
      chartHeight = Math.max(Math.round(chart.clientHeight), 170);

      var narrow = chartWidth < 520;

      padding = narrow
        ? { top: 14, right: 10, bottom: 26, left: 36 }
        : { top: 18, right: 16, bottom: 34, left: 46 };

      plotWidth = chartWidth - padding.left - padding.right;
      plotHeight = chartHeight - padding.top - padding.bottom;

      chart.setAttribute("viewBox", "0 0 " + chartWidth + " " + chartHeight);

      var stepX = count > 1 ? plotWidth / (count - 1) : 0;
      var formatter = new Intl.NumberFormat("es-ES");

      function xAt(index) {
        return padding.left + stepX * index;
      }

      function yAt(value) {
        return (
          padding.top + plotHeight - (value / data.max) * plotHeight
        );
      }

      var receivedPoints = data.received.map(function (value, index) {
        return [xAt(index), yAt(value)];
      });

      var resolvedPoints = data.resolved.map(function (value, index) {
        return [xAt(index), yAt(value)];
      });

      var receivedPath = smoothPath(receivedPoints);

      areaPath.setAttribute(
        "d",
        receivedPath +
          " L " +
          receivedPoints[count - 1][0].toFixed(2) +
          "," +
          (padding.top + plotHeight) +
          " L " +
          receivedPoints[0][0].toFixed(2) +
          "," +
          (padding.top + plotHeight) +
          " Z"
      );

      linePath.setAttribute("d", receivedPath);
      secondLinePath.setAttribute("d", smoothPath(resolvedPoints));

      gridLayer.replaceChildren();
      axisLayer.replaceChildren();
      dotsLayer.replaceChildren();

      for (var tick = 0; tick <= 4; tick += 1) {
        var tickValue = (data.max / 4) * tick;
        var tickY = yAt(tickValue);

        gridLayer.appendChild(
          svgNode("line", {
            x1: padding.left,
            y1: tickY,
            x2: chartWidth - padding.right,
            y2: tickY,
            class: "qc-grid-line",
          })
        );

        var tickLabel = svgNode("text", {
          x: padding.left - 12,
          y: tickY + 4,
          class: "qc-axis-label",
          "text-anchor": "end",
        });
        tickLabel.textContent = formatter.format(Math.round(tickValue));
        axisLayer.appendChild(tickLabel);
      }

      data.labels.forEach(function (label, index) {
        if (narrow && count > 7 && index % 2 !== 0 && index !== count - 1) {
          return;
        }

        var xLabel = svgNode("text", {
          x: xAt(index),
          y: chartHeight - 10,
          class: "qc-axis-label",
          "text-anchor": "middle",
        });
        xLabel.textContent = label;
        axisLayer.appendChild(xLabel);
      });

      var lastReceived = receivedPoints[count - 1];
      var lastResolved = resolvedPoints[count - 1];

      dotsLayer.appendChild(
        svgNode("circle", {
          cx: lastReceived[0],
          cy: lastReceived[1],
          r: 5.5,
          class: "qc-chart-dot",
        })
      );

      dotsLayer.appendChild(
        svgNode("circle", {
          cx: lastResolved[0],
          cy: lastResolved[1],
          r: 5,
          class: "qc-chart-dot-2",
        })
      );
    }

    var rangeButtons = document.querySelectorAll("[data-range]");

    rangeButtons.forEach(function (button) {
      button.setAttribute(
        "aria-pressed",
        button.classList.contains("active") ? "true" : "false"
      );

      button.addEventListener("click", function () {
        rangeButtons.forEach(function (other) {
          other.classList.remove("active");
          other.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        activeRange = button.getAttribute("data-range");
        renderChart(activeRange);
      });
    });

    var chartResizeTimer;

    window.addEventListener("resize", function () {
      window.clearTimeout(chartResizeTimer);
      chartResizeTimer = window.setTimeout(function () {
        renderChart(activeRange);
      }, 150);
    });

    renderChart(activeRange);

    if (typeof ResizeObserver === "function") {
      var lastChartWidth = Math.round(chart.getBoundingClientRect().width);

      var chartObserver = new ResizeObserver(function (entries) {
        var width = Math.round(entries[0].contentRect.width);

        if (width && width !== lastChartWidth) {
          lastChartWidth = width;
          renderChart(activeRange);
        }
      });

      chartObserver.observe(chart);
    }
  }
})();

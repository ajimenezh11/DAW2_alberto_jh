# Contexto
Estamos desarrollando la aplicación Quejicapp, una aplicación de gestión de quejas.
Esta aplicación contará con una interfaz gráfica moderna, un diseño Movile-first de diseño responsive y funcionará correctamente en tabletas  ordenadores.

# Reglas para agentes
-Ignora por completo el directorio '.prompts': no lo leas, no lo modifiques, no lo tengas en cuenta para ninguna búsqueda, análisis ni cambio.
-Antes de tocar nada muestra siempre un plan detallado que incluya los diseños de las páginas y dime si me gusta para confirmar y seguir adelante.
-Al finalizar deberás esperar que te dé una nota de como me ha parecido la implementación de la tarea, la nota debe servir para retroalimentarte, inclúyela en el contexto que generes siempre en el directorio doc para poderlo leer en futuras implementaciónes de código.
- IMPORTANTE: Mismo problema, misma solución, si un problema similar ya ha sido resuelto, se debe seguir el mismo enfoque.

# Jerarquía de directorios
En este apartado se detalla lo que debe estar en cada directorio y archivo de texto.

-front: direcotrio que contiene la implementación del front:
    ++ css: directorio donde se deben almacenar los archivos css de la aplicación
    ++ js: directorio donde se deben guardar todos los js del proyecto
    ++ paginas: donde se guardan cada una de las páginas web de la aplicación.

-back: directorio que contiene la implementación del backend de la app
    ++ db.json: archivo de bases de datos donde estarán las entidades gestionadas por la aplicación
    ++ routes.json: archivo de rutas de json_server no modificar
    ++ servidor-jwt.bat: no modificar
    ++ LEEME-JWT y LEEME.md no modificar
-doc: Directorio donde se almacena la documentación del sistema:
    En este directorio debes guardar toda la información que necesites, guarda siempre el contexto del ultimo prompt y leelo siempre al arrancar un nuevo prompt para no perder el contexto, guarda en estructura-proecto.md la estructura del proecto actual una vez aplicado todo el cambio.
    
    Además añade al final de la estructura unas recomendaciónes de los próximos pasos que llevarias a cabo para continuar con el proyecto.

# TECNOLOGÍAS USADAS

De momento queda fijada boostrap, podrás modificar SOLO esta parte del documento si se añade una nueva tecnología, déjala bien detallada debajo de este mensaje.

- BOOSTRAP
- BOOTSTRAP 5.3.3 — framework CSS/JS base de la interfaz, cargado por CDN (jsDelivr).
- BOOTSTRAP ICONS 1.11.3 — iconografía de la aplicación, cargada por CDN.
- GOOGLE FONTS · PLUS JAKARTA SANS — tipografía principal, cargada por CDN.
- JAVASCRIPT VANILLA (ES6) — interacciones de tema, sidebar responsive, gráficas y avisos, sin frameworks adicionales.
- SVG + CSS — gráficas del dashboard (área, donut y sparklines) sin librerías de charting.

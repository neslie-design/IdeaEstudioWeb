# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

IdeaEstudio reúne las herramientas de una diseñadora de interiores. La prioridad es automatizar su trabajo con archivos de AutoCAD y SketchUp; la página web del estudio es la segunda parte. La usuaria es diseñadora, no programadora: responde en español, sin jerga, y explica los pasos que tenga que hacer dentro de AutoCAD o SketchUp.

## Partes

Son tres piezas independientes, sin código compartido ni paso de compilación:

- `autocad/`: comandos en AutoLISP para AutoCAD 2025 para Mac. Los comandos llevan el prefijo `IE` (por ejemplo `IEVERSION`).
- `sketchup/`: extensión en Ruby para SketchUp 2026. `ideaestudio.rb` solo registra la extensión; el código va en `ideaestudio/main.rb`, dentro del módulo `IdeaEstudio`.
- `web/`: portafolio estático en HTML, CSS y JavaScript, sin frameworks ni dependencias (solo las tipografías de Google Fonts). Todos los textos, fotos y proyectos salen de `contenido.js`, que es el único archivo que edita la usuaria; `sitio.js` arma las tres páginas a partir de él. Tiene que seguir funcionando al abrir el HTML con doble clic, así que nada de módulos ni `fetch`. Los efectos al bajar salen de un solo motor en `sitio.js` (`escena(elemento, tipo, efecto)`), que escribe un avance de 0 a 1 en variables de CSS; el elemento que se mide nunca es el que se mueve, y sin la clase `vivo` (equipos que piden menos movimiento) todo debe verse completo y quieto. `preparar-fotos.sh` crea las copias ligeras de `img/_ligeras/` e `img/indice.js`: hay que correrlo al agregar o cambiar fotos o el dibujo SVG, porque la página lee el dibujo de ese índice. Los proyectos son reales; sus fotos originales están en `web/Proyectos/`, sin historial: no las modifiques, la página usa las copias JPG de `img/`. Proyecto Tania está con `oculto: true` porque la usuaria quitó su carpeta. `img/live-aeropuerto/recamara-dibujo.svg` está trazado sobre `recamara.jpg`: si cambia una, cambia la otra.

`proyectos/` guarda los archivos reales de clientes (`.dwg`, `.skp`). Git los ignora, así que no tienen historial para recuperarlos: trabaja sobre una copia y no sobrescribas los originales.

## Comandos

```bash
# Ver la web
open web/index.html

# Después de agregar o cambiar fotos de la web
bash web/preparar-fotos.sh

# Revisar la sintaxis de la extensión de SketchUp
/usr/bin/ruby -c sketchup/ideaestudio.rb
/usr/bin/ruby -c sketchup/ideaestudio/main.rb
```

Para cargar la extensión en SketchUp, en la consola de Ruby:

```ruby
load '/Users/nesliereyescruz/Documents/IdeaEstudio/sketchup/ideaestudio.rb'
```

Después de cambiar `main.rb`, vuelve a cargar `sketchup/ideaestudio/main.rb`; el registro de la extensión solo se ejecuta una vez por sesión.

Para cargar los comandos en AutoCAD, en la línea de comandos:

```lisp
(load "/Users/nesliereyescruz/Documents/IdeaEstudio/autocad/ideaestudio.lsp")
```

Todavía no hay pruebas automáticas ni linter.

## Límites del entorno

- AutoCAD para Mac no tiene ActiveX (`vla-*`, `vlax-*`), .NET ni VBA. Muchos ejemplos de AutoLISP en internet son de Windows y dependen de ellos; usa `command`, `entget`, `entmod`, `entmake` y `ssget`.
- SketchUp ejecuta Ruby 3.2.2, pero el `/usr/bin/ruby` del sistema es 2.6: `ruby -c` marca como error la sintaxis más nueva aunque en SketchUp funcione.
- Un servidor local iniciado desde el panel de vista previa de la app no puede leer `Documentos` (macOS lo bloquea). Abre el HTML directamente; el panel tampoco ejecuta los `.js` que acompañan a un HTML local, así que para probar `web/` ahí hace falta `python3 -m http.server --bind 127.0.0.1 --directory web` desde la terminal.

# Luz Propia PR

Página web de incidencia (*advocacy web page*) sobre energía solar con baterías para Puerto Rico.
Proyecto final del curso **COMP2051 – Web Dev Client-Side (Front-End)**, Inter American University of Puerto Rico.

**Autor/a:** Alexis Joel Espaillat Feliciano

- **Repositorio:** https://github.com/Nicolas1120/luz-propia-pr
- **Sitio publicado:** https://nicolas1120.github.io/luz-propia-pr/

## Tema, propósito y audiencia

- **Tema:** defender la energía solar con baterías en hogares y comunidades para tener una luz más confiable después de los huracanes.
- **Propósito:** informar, persuadir y movilizar (compromiso, mensaje a legisladores, calculadora y compartir).
- **Audiencia:** residentes de Puerto Rico de 18 a 45 años que han vivido apagones y familias de comunidades que tardan más en recuperarse.

## Estructura

```
index.html        Inicio (hero, datos clave, propuesta, pasos)
problema.html     El problema (línea de tiempo interactiva)
solucion.html     La solución (pilares, juego mito o realidad, preguntas frecuentes)
actua.html        Actúa (compromiso, mensaje, calculadora, contactos y compartir)
fuentes.html      Fuentes, acerca del proyecto y accesibilidad
404.html          Página de error
css/styles.css    Estilos (variables, modo oscuro, responsive)
js/               main.js, efectos.js, linea-tiempo.js, quiz.js, calculadora.js, peticion.js
img/              logo, favicon e ilustración principal (SVG)
```

## Tecnologías

HTML5 semántico, CSS3 (variables, grid, flexbox, media queries) y JavaScript puro. Sin librerías ni rastreadores.

## Cómo verlo en local

Abre `index.html` en el navegador, o corre un servidor sencillo:

```
python3 -m http.server 8000
```

y visita http://localhost:8000.

## Publicación en GitHub Pages

1. Sube el contenido de esta carpeta a la raíz del repositorio (rama `main`).
2. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Espera uno o dos minutos. La página está publicada en https://nicolas1120.github.io/luz-propia-pr/

## Accesibilidad

Enlace para saltar al contenido, landmarks (`header`, `nav`, `main`, `footer`), textos alternativos, formularios con etiquetas y mensajes de error, pestañas y menú accesibles con teclado, contraste alto, modo oscuro y soporte para `prefers-reduced-motion`.

## Fuentes

Ver la página `fuentes.html`.

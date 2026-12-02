# Portafolio Quest — GitHub Pages

Portafolio interactivo estilo RPG preparado para publicarse en GitHub Pages.

## Estructura

```text
portafolio-mecha-github/
├── index.html
├── assets/
│   ├── icons/
│   ├── images/
│   └── sprites/
├── css/
│   ├── base.css
│   ├── controls.css
│   └── menu.css
├── js/
│   ├── character.js
│   ├── config.js
│   ├── game.js
│   └── world.js
└── README.md
```

## Probar localmente

Abre `index.html` en un navegador. Para una prueba más fiel a GitHub Pages, puedes iniciar un servidor local desde esta carpeta, por ejemplo con la extensión Live Server de VS Code.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `portafolio-mecha`.
2. Sube **todo el contenido** de esta carpeta (no solamente `index.html`).
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. GitHub generará una dirección similar a `https://tuusuario.github.io/portafolio-mecha/`.

Si el repositorio se llama `tuusuario.github.io`, la página se publicará en `https://tuusuario.github.io/`.

## Dónde editar el contenido

- `js/config.js`: proyectos, redes, estudios, cursos, tesis, textos y enlaces.
- `js/character.js`: apariencia y colores del personaje.
- `js/world.js`: mapas, escenarios, edificios, objetos y decoraciones.
- `js/game.js`: movimiento, controles, diálogos, tamaño de pantalla y menú.
- `css/`: estilos visuales.
- `assets/`: imágenes, sprites e iconos que agregues después.

Los archivos JavaScript se cargan en orden desde `index.html`; conserva ese orden si agregas más scripts.

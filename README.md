# Angular 11: Navegación Responsiva con Angular Material

Aplicación Angular 11 que implementa una navegación responsiva completa combinando una barra superior (`mat-toolbar`) en escritorio y un menú lateral desplegable (`mat-sidenav` + `mat-nav-list` + `mat-menu`) en pantallas pequeñas, además de un contenedor adaptable con Flex Layout y vistas para `Home` (`/home` con `mat-tab-group`), `Owner` (`/owner`) y `Account` (`/account`).

## Tecnologías relevantes

- **Angular `~11.0.0`** y **Angular CLI `~11.0.1`**
- **TypeScript `~4.0.2`**
- **Angular Material `^11.0.1`** (`MatSidenav`, `MatToolbar`, `MatTabs`, `MatIcon`, `MatButton`, `MatList`, `MatMenu`) y **Angular CDK**
- **@angular/flex-layout `^11.0.0-beta.33`** (directivas responsivas `fxLayout`, `fxFlex`, `fxHide`)
- **RxJS `~6.6.0`** y **Zone.js `~0.10.2`**
- **SCSS** (tema precompilado `indigo-pink.css` y estilos por componente)
- **Karma + Jasmine** (pruebas unitarias), **Protractor** (e2e) y **TSLint / Codelyzer**
- **Wrapper de compatibilidad Node** (`scripts/run-ng.js` y `scripts/node-compat.js`) para soporte de `--openssl-legacy-provider` y `http_parser` en versiones recientes de Node.js

## Requisitos

- Node.js y npm

## Instalación y comandos

```bash
npm install
npm start        # Servidor de desarrollo en http://localhost:4200/
npm run build    # Compilación en dist/ResponsiveNav/ (usa -- --prod para producción)
npm test         # Pruebas unitarias en Karma + Jasmine
npm run lint     # Validación de reglas TSLint
npm run e2e      # Pruebas end-to-end con Protractor
```

## Estructura principal

```text
scripts/
  run-ng.js                     # Lanzador de ng con compatibilidad para Node moderno
  node-compat.js                # Shim de http_parser para webpack-dev-server
src/app/
  app-routing.module.ts         # Rutas /home, /owner, /account y fallback **
  material/material.module.ts   # Exportación centralizada de módulos Material
  layout/                       # Wrapper responsivo (80% en desktop, 100% < md)
  navigation/
    header/                     # Barra superior y botón hamburguesa móvil
    sidenav-list/               # Menú lateral y submenú mat-menu
  home/                         # Vista principal con mat-tab-group
  owner/                        # Vista de Owner Actions (/owner)
  account/                      # Vista de Account Actions (/account)
```

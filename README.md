# Mi día — app de seguimiento personal

App web personal para registrar cómo fue el día (ansiedad, comidas, actividades,
siestas, migrañas, notas) y ver el mes completo en un calendario de colores.
Todos los datos quedan guardados **solo en el teléfono** (localStorage) — nada
se envía a ningún servidor.

## 1. Preparar tu MacBook Pro M1

Necesitás Node.js instalado. La forma más simple en Apple Silicon es con
[Homebrew](https://brew.sh):

```bash
# Si no tenés Homebrew instalado:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Node.js (versión 20 LTS anda perfecto)
brew install node
```

Comprobá que quedó instalado:

```bash
node -v   # debería mostrar v20.x o superior
npm -v
```

No hace falta nada especial por ser Apple Silicon — Node y Vite corren nativos
en M1 sin configuración extra.

## 2. Correr el proyecto en local

```bash
cd bienestar-app
npm install
npm run dev
```

Esto abre la app en `http://localhost:5173`. Para probarla como si fuera el
celular, achicá la ventana del navegador o abrí las herramientas de
desarrollador (⌘+⌥+I en Chrome) y activá la vista de dispositivo móvil.

### Probarla en el Android real mientras desarrollás

Con el teléfono y la Mac en la misma red wifi:

```bash
npm run dev -- --host
```

Te va a mostrar una URL tipo `http://192.168.x.x:5173` — abrila desde Chrome
en el Android.

## 3. Subir a GitHub y publicar con GitHub Pages

```bash
git init
git add .
git commit -m "Primera versión"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git
git push -u origin main
```

Importante: en `vite.config.js`, cambiá `base: '/bienestar-app/'` por
`/NOMBRE-DEL-REPO/` (el nombre real que le pongas al repositorio).

Para publicar, la forma más simple es con el paquete `gh-pages`:

```bash
npm install gh-pages -D
```

Agregá en `package.json`, dentro de `"scripts"`:

```json
"deploy": "vite build && gh-pages -d dist"
```

Y después, cada vez que quieras publicar una actualización:

```bash
npm run deploy
```

Luego andá a GitHub → tu repo → **Settings → Pages** → en "Source" elegí la
rama `gh-pages`. En un par de minutos la app va a estar en
`https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`. Ese es el link que le
pasás a tu pareja.

### Repo privado (recomendado)

Como el link de GitHub Pages es público para cualquiera que lo tenga, pero el
código en sí no expone datos personales (nada se guarda en el repo), no es
obligatorio, pero si tenés GitHub Student Pack (gratis para estudiantes de
UNLaM) podés tener el repositorio en privado sin perder la posibilidad de
usar Pages.

## 4. "Instalar" la app en el Android (PWA)

Una vez publicada, desde el Android:

1. Abrí el link en Chrome
2. Menú (⋮) → **"Agregar a pantalla de inicio"** / **"Instalar app"**

Va a quedar como un ícono más, y se abre a pantalla completa, sin la barra
del navegador.

## Estructura del proyecto

```
src/
  components/
    PinLock.jsx        → pantalla de bloqueo con código
    DailyForm.jsx       → formulario del día
    CalendarView.jsx    → calendario mensual de colores
    Summary.jsx         → resumen del mes (para repasar antes de una charla)
    TabBar.jsx           → navegación inferior
  utils/
    storage.js           → todo el manejo de localStorage
  styles/
    tokens.css           → paleta de colores y estilos base
```

## Sobre la seguridad

- Los datos **nunca salen del teléfono** — no hay backend, no hay base de
  datos externa, todo vive en `localStorage`.
- Hay un PIN de acceso opcional (se configura la primera vez que se abre la
  app) para que, si alguien más agarra el teléfono, no pueda ver los datos
  sin el código.
- Si en algún momento quieren borrar todo, alcanza con borrar los datos del
  sitio desde la configuración del navegador (Chrome → Configuración del
  sitio → Borrar datos).

## Ideas para más adelante

- Modo de paleta de colores alternativo con temática de Friends
- Botón de "momentos difíciles" con sugerencias de actividades
- Persistencia en la nube (por ejemplo con Supabase) para no depender de un
  solo dispositivo
- Gráficos de patrones (por día de la semana, correlación con comidas/
  actividades, etc.)

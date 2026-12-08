# Paradise Nursery — tienda de plantas con React y Redux

[![CI](https://github.com/MaggiePeru/e-plantshopping/actions/workflows/ci.yml/badge.svg)](https://github.com/MaggiePeru/e-plantshopping/actions)
![React](https://img.shields.io/badge/React-18-61dafb)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764abc)

**Demo:** https://maggieperu.github.io/e-plantshopping/ *(disponible cuando GitHub Pages esté activado)*

Tienda en línea de plantas de interior: catálogo por categorías, carrito con cantidades y subtotales, y contador de productos en la barra de navegación. Proyecto del curso de **React** de IBM (Coursera). El estado global del carrito se maneja con **Redux Toolkit**.

> **English summary:** E-commerce front-end for indoor plants built with React 18, Vite and Redux Toolkit. Product catalogue, cart with quantity controls, live item counter and totals. Cart logic is covered by Vitest tests and the site is built and deployed with GitHub Actions.

## Funciones

- Catálogo de plantas por categoría con botón **Add to Cart** (se marca como *Added* mientras esté en el carrito).
- Carrito con botones **+ / −**, eliminar, subtotal por planta y total general.
- Contador de unidades en el ícono del carrito.
- El botón de pago es una demo: muestra un aviso, no procesa pagos.

## Qué demuestra

- Estado global con `createSlice`, reducers y **selectores** (`selectTotalQuantity`, `selectTotalAmount`).
- Componentes funcionales con hooks y `PropTypes`.
- Pruebas con **Vitest** (reducers, selectores y renderizado), ESLint sin errores y CI.
- Publicación automática en GitHub Pages con GitHub Actions.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

## Estructura

```
src/
├── CartSlice.js      # Redux: reducers y selectores del carrito
├── store.js
├── ProductList.jsx   # catálogo + barra de navegación
├── CartItem.jsx      # carrito
├── AboutUs.jsx, App.jsx
tests/                # Vitest
```

## Autora

Madeleine — [@MaggiePeru](https://github.com/MaggiePeru)

# 🛒 Amazon Test - Prueba Automatizada con Cypress

Proyecto de pruebas automatizadas E2E (End-to-End) utilizando **Cypress** para verificar el flujo de búsqueda y agregado de productos al carrito de compras en [Amazon México](https://www.amazon.com.mx).

---

## 📋 Descripción

Este ejercicio consiste en automatizar las siguientes acciones en Amazon:

1. Abrir la página principal de Amazon México
2. Buscar un producto (teclado mecánico)
3. Hacer clic en el primer resultado
4. Agregar el producto al carrito de compras
5. Verificar que el carrito contiene al menos un producto

---

## 🛠️ Tecnologías utilizadas

- [Cypress](https://www.cypress.io/) v15.13.0
- JavaScript
- Node.js

---

## 📁 Estructura del proyecto
```
amazon-test/
├── cypress/
│   ├── e2e/
│   │   └── amazon-cart.cy.js   # Archivo principal de pruebas
│   ├── fixtures/
│   └── support/
│       └── e2e.js
├── cypress.config.js            # Configuración de Cypress
├── package.json
└── README.md
```

## 🧪 Casos de prueba

| Prueba | Descripción | Estado |
|---|---|---|
| Abrir Amazon | Verifica que la página carga correctamente | ✅ |
| Buscar producto | Escribe en el buscador y presiona buscar | ✅ |
| Seleccionar producto | Hace clic en el primer resultado | ✅ |
| Agregar al carrito | Hace clic en "Agregar al carrito" | ✅ |

---

## 👤 Autor

**Alejandro Villaescusa**  
[GitHub](https://github.com/alexvillhen)

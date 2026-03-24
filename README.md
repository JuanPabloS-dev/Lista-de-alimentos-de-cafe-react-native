# ☕ CafeDev - Fast Food Mobile App

Aplicación móvil desarrollada con React Native que consume una API pública de comida rápida, implementando funcionalidades de búsqueda y paginación manual para optimizar la experiencia de usuario y la gestión eficiente de datos.

---

# 📱 Vista General

CafeDev permite visualizar productos de comida rápida desde una API externa, navegar entre páginas de resultados y realizar búsquedas específicas sin cargar grandes volúmenes de información.

---

# 🚀 Tecnologías Utilizadas

- React Native
- Expo
- TypeScript
- REST API
- React Hooks
- Component-Based Architecture

---

# 🧩 Proceso de Desarrollo (Línea de Tiempo)

## 1️⃣ Configuración inicial del proyecto

Se crea el proyecto con Expo Router y estructura basada en archivos.

**Objetivo:**

- Configurar entorno
- Crear primera pantalla
- Validar renderizado

---

## 2️⃣ Consumo de API

Se integra la API pública de comida rápida para obtener los productos.

**Funcionalidad agregada:**

- Petición GET
- Manejo de estado con useState
- useEffect para carga inicial

---

## 3️⃣ Renderizado de lista

Se implementa FlatList para mostrar los productos obtenidos.

**Funcionalidad agregada:**

- Lista dinámica
- Renderizado de imagen
- Renderizado de nombre y precio

---

## 4️⃣ Componentización

Se separa la interfaz en componentes reutilizables.

**Componentes creados:**

- SearchBar
- FoodList
- FoodCard

**Beneficios:**

- Código escalable
- Reutilización
- Mejor organización

---

## 5️⃣ Navegación a detalle

Se implementa navegación entre pantallas.

**Funcionalidad agregada:**

- Pantalla de detalle
- Paso de parámetros
- Visualización individual del producto

---

## 6️⃣ Implementación de búsqueda

Se agrega un módulo de búsqueda manual con botón.

**Funcionalidad agregada:**

- Input controlado
- Botón "Buscar"
- Filtrado de resultados
- Reinicio de lista al limpiar campo

---

## 7️⃣ Sistema de paginación manual

Se implementa paginación mediante botones.

**Funcionalidad agregada:**

- Botón "Anterior"
- Botón "Siguiente"
- Bloques de 10 elementos
- Deshabilitar botones según página

---

## 8️⃣ Control de errores

Se añade validación cuando no hay resultados.

**Funcionalidad agregada:**

- Mensaje "Elemento no encontrado"
- Manejo de búsqueda vacía

---

## 9️⃣ Mejora de interfaz de usuario

Se aplica una paleta de colores café y beige para mejorar la experiencia visual.

**Mejoras UI:**

- Botones personalizados
- Fondo temático
- Estilo consistente

---

# 📊 Funcionalidades Finales

✔ Consumo de API REST
✔ Renderizado dinámico de lista
✔ Navegación a detalle
✔ Búsqueda manual
✔ Paginación manual
✔ Manejo de errores
✔ Componentización
✔ UI personalizada

---

# 🌐 API Utilizada

https://devsapihub.com/api-fast-food

---

# ▶️ Cómo ejecutar el proyecto

```bash
npm install
npx expo start
```

---

# 👨‍💻 Autor

Desarrollado como evidencia del programa ADSO - SENA
Proyecto enfocado en optimización de experiencia de usuario mediante paginación y búsqueda.

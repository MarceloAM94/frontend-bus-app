# 🖥️ Frontend - Bus App

## 📖 Descripción
Aplicación frontend en **React 18 (Vite + SWC)** para consumir la API del backend (Bus API).

Muestra:
- Una tabla con buses.
- Paginación con botones "Previous" y "Next".
- Un botón **View** en cada fila para consultar `/bus/{id}`.

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio
```bash
git clone git@github.com:MarceloAM94/frontend-bus-app.git
cd frontend-bus-app
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Levantar el servidor de desarrollo
```bash
npm run dev
```

👉 La app estará en `http://localhost:5173`.

---

## 🔗 Conexión con el backend
- El backend debe estar corriendo en `http://localhost:8080`.
- Los requests usan **Basic Auth**:
  - Usuario: `admin`
  - Contraseña: `12345`

---

## 📦 Estructura principal
```
src/
├── App.jsx        # Tabla con buses, paginación y botón View
├── App.css        # Estilos basados en la paleta del logo
└── main.jsx       # Render principal de React
```

---

## 🎨 Estilos
La tabla y botones usan una paleta de colores inspirada en el logo de la empresa:

- Morado oscuro: `#6B1D82`
- Fucsia fuerte: `#E5007E`
- Rosa claro: `#F38CB8`
- Blanco de fondo: `#FFFFFF`

---

## ✅ Funcionalidades
- Consume el endpoint `/bus?page=0&size=5` y muestra los resultados en tabla.
- Paginación con botones "Previous" y "Next".
- Botón **View** en cada fila → hace fetch a `/bus/{id}` y muestra los detalles en un `alert`.

---

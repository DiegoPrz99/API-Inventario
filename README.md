# 🧩 Prueba Desarrollador - API Backend

API RESTful desarrollada en **Node.js** y **Sequelize (ORM)**, que gestiona productos, usuarios y compras.  
Incluye autenticación con **JWT**, control de roles (ADMIN / CLIENT), y documentación automática con **apidoc**.

---

## 🚀 Tecnologías utilizadas

- **Node.js** + **Express** — Framework para el servidor.
- **Sequelize** — ORM para interactuar con la base de datos MySQL.
- **MySQL** — Base de datos relacional.
- **JWT (JSON Web Token)** — Autenticación basada en tokens.
- **apidoc** — Generador de documentación de la API.
- **dotenv** — Manejo de variables de entorno.

---

## 📁 Estructura del proyecto

```
prueba-desarrollador/
├─ package.json
├─ .env.example
├─ README.md
├─ src/
│ ├─ app.js
│ ├─ server.js
│ ├─ config/
│ │ └─ config.js
│ ├─ models/
│ │ ├─ index.js
│ │ ├─ user.js
│ │ ├─ product.js
│ │ ├─ purchase.js
│ │ └─ purchaseItem.js
│ ├─ controllers/
│ │ ├─ authController.js
│ │ ├─ productController.js
│ │ └─ purchaseController.js
│ ├─ routes/
│ │ ├─ auth.js
│ │ ├─ products.js
│ │ └─ purchases.js
│ ├─ middlewares/
│ │ ├─ authMiddleware.js
│ │ ├─ roleMiddleware.js
│ │ └─ errorHandler.js
│ └─ utils/
│    └─ logger.js
└─ docs/
   └─ apidoc/
```

---

## ⚙️ Configuración inicial

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/DiegoPrz99/API-Inventario.git
cd api_inventario
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Configurar variables de entorno
Crea un archivo `.env` en la raíz (puedes basarte en `.env.example`):

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=123456
DB_NAME=prueba_db
DB_DIALECT=mysql
JWT_SECRET=secret-key
JWT_EXPIRES_IN=1d
```

---

## 🧠 Scripts disponibles

| Comando | Descripción |
|----------|--------------|
| `npm start` | Inicia el servidor en modo producción |
| `npm run dev` | Inicia el servidor en modo desarrollo con nodemon |
| `npm run apidoc` | Genera la documentación de la API en `/docs/apidoc` |

---

## 🧰 Endpoints principales

### 🔐 **Autenticación**
| Método | Endpoint | Descripción |
|--------|-----------|--------------|
| POST | `/api/auth/register` | Registro de nuevo usuario |
| POST | `/api/auth/login` | Inicio de sesión |

---

### 📦 **Productos**
| Método | Endpoint | Descripción | Rol |
|--------|-----------|-------------|------|
| GET | `/api/products` | Listar productos | ADMIN / CLIENT |
| POST | `/api/products` | Crear producto | ADMIN |
| GET | `/api/products/:id` | Obtener producto por ID | ADMIN / CLIENT |
| PUT | `/api/products/:id` | Actualizar producto | ADMIN |
| DELETE | `/api/products/:id` | Eliminar producto | ADMIN |

---

### 🧾 **Compras**
| Método | Endpoint | Descripción | Rol |
|--------|-----------|-------------|------|
| POST | `/api/purchases` | Crear compra | CLIENT |
| GET | `/api/purchases/:id` | Ver detalle de compra | CLIENT / ADMIN |
| GET | `/api/purchases` | Historial de compras del cliente | CLIENT |
| GET | `/api/purchases/admin/all` | Ver todas las compras | ADMIN |

---

## 🔑 Roles del sistema

- **ADMIN:** puede crear, editar y eliminar productos, además de ver todas las compras.
- **CLIENT:** puede registrar compras y consultar su historial.

---

## 📘 Documentación de la API

Genera y consulta la documentación automáticamente con **apidoc**.

### 1️⃣ Generar documentación
```bash
npm run apidoc
```

### 2️⃣ Abrir en el navegador
Abre el archivo:
```
docs/apidoc/index.html
```
o visita:
```
http://localhost:3000/docs/apidoc
```

---

## 🧩 Ejemplo de request - Login

**POST /api/auth/login**

```json
{
  "email": "usuario@example.com",
  "password": "123456"
}
```

**Respuesta exitosa:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5...",
  "user": {
    "id": 1,
    "name": "Diego Pérez",
    "email": "usuario@example.com",
    "role": "CLIENT"
  }
}
```

---

# Catálogo API Backend 

Este es el backend modular para el proyecto de catálogo, construido con **Node.js**, **Express** y **PostgreSQL**.

##  Tecnologías
- Node.js
- Express
- PostgreSQL (pg)
- Dotenv (Seguridad de variables)
- CORS (Habilitado para integración con Frontend)

##  Estructura del Proyecto
- `src/index.js`: Punto de entrada y configuración del servidor.
- `src/routes/`: Lógica de los endpoints (CRUD completo).
- `src/config/`: Configuración de la conexión a la base de datos.

##  Instalación
1. Clonar el repositorio.
2. Ejecutar `npm install`.
3. Configurar el archivo `.env` basado en `.env.example`.
4. Iniciar con `node src/index.js`.
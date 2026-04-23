#  Asistente de Inventario Inteligente con IA

Aplicación web para gestión de inventario con operaciones CRUD, integrando un modelo de lenguaje local (Ollama) que genera automáticamente nombre, descripción y precio sugerido a partir de una breve idea del producto.

# Descripción

El proyecto permite a los usuarios registrar productos en un inventario de forma inteligente. A partir de una descripción corta:

- Nombre del producto
- Descripción breve
- Precio sugerido

El usuario puede editar la información generada antes de guardarla en la base de datos. La aplicación permite crear, leer, actualizar y eliminar productos (CRUD completo).

# Tecnologías usadas

| Tecnología      | Propósito                           |
|-----------------|-------------------------------------|
| React + Next.js | Frontend y API Routes (backend)     |
| Supabase        | Base de datos (PostgreSQL)          |
| Ollama          | Modelo de lenguaje local (LLM)      |
| CSS             | Estilos y diseño responsive         |

## 📦 Instalación y ejecución

### Requisitos previos

- Node.js (v18 o superior)
- npm
- Supabase cuenta y proyecto
- Ollama instalado localmente (llama3.2:1b)


```bash
npm run dev
```
# Consideraciones
> No tiene manejo de errores
> El css esta sencillo y se agregaron en global.css



# Guía de Instalación - VeterinariaWEB

## Requisitos Previos

- **Node.js** 18+ y npm
- **Python** 3.11+
- **PostgreSQL** 14+

## Instalación Paso a Paso

### 1. Configurar Base de Datos PostgreSQL

```sql
-- Conectarse a PostgreSQL
psql -U postgres

-- Crear base de datos
CREATE DATABASE veterinaria;

-- Crear usuario (opcional)
CREATE USER vet_user WITH PASSWORD 'tu_password_seguro';
GRANT ALL PRIVILEGES ON DATABASE veterinaria TO vet_user;
```

### 2. Configurar Backend (FastAPI)

```bash
# Navegar al directorio backend
cd backend

# Crear archivo .env desde el ejemplo
copy .env.example .env

# Editar .env con tus credenciales
# DATABASE_URL=postgresql://postgres:tu_password@localhost:5432/veterinaria
# SECRET_KEY=genera-una-clave-secreta-muy-larga-y-aleatoria

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual (Windows)
venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Crear tablas en la base de datos
python -c "from database import Base, engine; Base.metadata.create_all(bind=engine)"
```

### 3. Configurar Frontend (React)

```bash
# Navegar al directorio frontend
cd frontend

# Crear archivo .env desde el ejemplo
copy .env.example .env

# Instalar dependencias
npm install
```

### 4. Ejecutar la Aplicación

#### Terminal 1 - Backend:
```bash
cd backend
venv\Scripts\activate
uvicorn main:app --reload
```
El backend estará disponible en: http://localhost:8000

#### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```
El frontend estará disponible en: http://localhost:5173

## Verificación

1. Abrir http://localhost:5173 en tu navegador
2. Deberías ver la página principal de VeterinariaWEB
3. Registrar una cuenta nueva
4. Iniciar sesión y probar las funcionalidades

## Crear Usuario Administrador (Opcional)

```python
# En el directorio backend, con el entorno virtual activado
python

from database import SessionLocal
from models import User
from auth import get_password_hash

db = SessionLocal()

admin = User(
    email="admin@veterinaria.com",
    username="admin",
    full_name="Administrador",
    hashed_password=get_password_hash("admin123"),
    role="admin",
    is_active=True
)

db.add(admin)
db.commit()
print("Usuario administrador creado")
```

## Solución de Problemas

### Error de conexión a la base de datos
- Verificar que PostgreSQL esté ejecutándose
- Verificar credenciales en el archivo .env
- Verificar que la base de datos "veterinaria" exista

### Error en npm install
- Eliminar node_modules y package-lock.json
- Ejecutar `npm cache clean --force`
- Volver a ejecutar `npm install`

### Puerto en uso
- Backend: Cambiar puerto en main.py o matar proceso en puerto 8000
- Frontend: Cambiar puerto en vite.config.ts

## Producción

### Backend con Gunicorn (Linux/Mac)
```bash
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Frontend Build
```bash
cd frontend
npm run build
# Los archivos estarán en frontend/dist
```

## Seguridad

⚠️ **IMPORTANTE para Producción:**
- Cambiar SECRET_KEY en .env a una clave aleatoria segura
- Usar contraseñas fuertes para la base de datos
- Configurar CORS apropiadamente
- Usar HTTPS en producción
- Nunca commitear archivos .env al repositorio

# VeterinariaWEB - Professional Veterinary Clinic Management System

## 🏥 Overview
Enterprise-grade veterinary clinic management system built with modern technologies for high-volume client handling.

## 🚀 Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: TailwindCSS + shadcn/ui
- **Backend**: FastAPI (Python 3.11+)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Authentication**: JWT + bcrypt
- **SEO**: React Helmet Async + Server-side rendering support
- **State Management**: React Query + Zustand
- **Icons**: Lucide React

## 📋 Features
- ✅ Client & Pet Management
- ✅ Appointment Scheduling
- ✅ Medical Records System
- ✅ Veterinarian Management
- ✅ Service Catalog
- ✅ Authentication & Authorization
- ✅ SEO Optimized
- ✅ Responsive Design
- ✅ Real-time Updates
- ✅ Analytics Dashboard

## 🛠️ Installation

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- PostgreSQL 14+

### Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost/veterinaria
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

## 📦 Production Deployment
```bash
# Frontend build
cd frontend
npm run build

# Backend with gunicorn
cd backend
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## 🔒 Security Features
- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- SQL injection prevention
- XSS protection

## 📈 Scalability
- Async database operations
- Connection pooling
- Optimized queries with indexes
- Lazy loading components
- Image optimization

## 📄 License
MIT License

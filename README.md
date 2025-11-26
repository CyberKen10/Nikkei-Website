# Nikkei - News Portal

Modern news portal built with Next.js (Frontend) and NestJS (Backend).

## 🚀 Installation

### Backend
```bash
cd backend
npm install
npm run start:dev
```
→ API: http://localhost:3001
→ Swagger: http://localhost:3001/api/docs

### Frontend
```bash
cd frontend
npm install
npm run dev
```
→ Web: http://localhost:3000

## 📁 Structure
```
├── frontend/     # Next.js
├── backend/      # NestJS
├── free-bootstrap-magazine-template/  # Original template
└── SINCRONIZACION.md  # Backend-Frontend sync report
```

## 🎨 Tech Stack
- **Frontend**: Next.js 14, React, TypeScript, Bootstrap
- **Backend**: NestJS, TypeORM, SQLite
- **Deployment**: Vercel (Frontend), Railway/Render (Backend)

## ✅ Backend-Frontend Synchronization

### Type System
All TypeScript interfaces are fully synchronized between backend entities and frontend types:
- **News**: Includes all fields (views, published, categoryId)
- **Category**: Complete with description and image fields
- **Comment**: Supports nested replies with parentId
- **ContactMessage**: Full interface definition

### API Integration
- All API endpoints use strongly-typed interfaces (no `any` types)
- DTOs match backend validation rules
- Paginated responses use `PaginatedResponse<T>` type
- Proper error handling and type safety throughout

### Components
All React components are typed with proper interfaces:
- `NewsCard`: Uses `News` interface
- `Navbar`, `Footer`, `Sidebar`: Use `Category[]` interface
- `Topbar`: Uses `News[]` for trending news
- Full TypeScript support with IntelliSense
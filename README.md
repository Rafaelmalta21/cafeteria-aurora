# Café Aurora - Painel do Gerente

Painel administrativo para gestão de cafeterias com React + Vite + Spring Boot.

## 🚀 Tecnologias

**Frontend:**
- React 18 + Vite
- Tailwind CSS v4
- React Router DOM
- Lucide React (ícones)
- clsx + tailwind-merge

**Backend:**
- Spring Boot 3.2
- Java 21
- SQL Server / H2
- Spring Data JPA
- JWT Authentication
- Flyway Migrations

## 📦 Funcionalidades

- **Dashboard** - KPIs, gráficos de vendas, atividade recente, top produtos
- **Clientes** - CRUD completo, filtros, programa de fidelidade
- **Recompensas** - Gestão do programa de fidelidade
- **Balcão** - Gestão de pedidos em tempo real (kanban)
- **Configurações** - 7 abas (Geral, Fidelidade, Pedidos, Pagamentos, Notificações, Aparência, Conta)

## 🎨 Tema Multi-tenant

Totalmente configurável via `.env`:
- Nome, cores, logo da cafeteria
- Regras de fidelidade (pontos, tiers, bônus)
- Delivery, pagamentos, notificações
- Multi-tenant nativo

## 🚀 Como rodar

### Frontend
```bash
npm install
npm run dev
# http://localhost:3000
```

### Backend
```bash
cd backend
./mvnw spring-boot:run
# http://localhost:8080/api
```

### Docker
```bash
docker-compose up -d
```

## 🔐 Login Demo

- **E-mail:** `admin@cafe-do-joao.com`
- **Senha:** `123456`

## 📦 Deploy

- **Frontend:** Netlify (auto-deploy GitHub)
- **Backend:** Railway / Render / AWS

---

**Auto-deploy test** $(Get-Date -Format 'HH:mm:ss')Auto-deploy test Wed 12/16/2026 18:24:18.85 

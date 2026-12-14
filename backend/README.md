# Cafeteria Aurora - Backend API

API RESTful para gestão de cafeterias multi-tenant, construída com **Spring Boot 3.2**, **Java 21**, **SQL Server** e **JWT**.

---

## 🚀 Tecnologias

| Camada | Tecnologia |
|--------|------------|
| Framework | Spring Boot 3.2.5 |
| Linguagem | Java 21 |
| Banco | SQL Server 2022 (prod) / H2 (dev/test) |
| ORM | Spring Data JPA / Hibernate |
| Segurança | Spring Security + JWT (JJWT 0.12) |
| Documentação | SpringDoc OpenAPI 3 (Swagger UI) |
| Migrações | Flyway |
| Validação | Bean Validation (Hibernate Validator) |
| Mapeamento | MapStruct |
| Build | Maven 3.9+ |
| Container | Docker (multi-stage) |

---

## 📦 Estrutura do Projeto

```
backend/
├── src/main/java/com/cafeaurora/
│   ├── config/          # Configurações (Security, OpenAPI, etc)
│   ├── controller/      # Controllers REST
│   ├── domain/          # Entidades JPA
│   ├── dto/             # Data Transfer Objects
│   ├── exception/       # Exceções customizadas + handler global
│   ├── repository/      # Spring Data Repositories
│   ├── security/        # JWT Token Provider, Filters
│   └── service/         # Lógica de negócio (a implementar)
├── src/main/resources/
│   ├── application.yml  # Configuração principal (perfis dev/prod/test)
│   └── db/migration/    # Scripts Flyway (V1__init.sql, etc)
├── Dockerfile           # Multi-stage build
├── pom.xml              # Maven dependencies
└── init-db.sql          # Script de inicialização SQL Server
```

---

## 🎯 Funcionalidades Implementadas

### Multi-tenancy
- Isolamento por `tenant_id` em todas as entidades
- Header `X-Tenant-ID` para identificação
- Configurações por cafeteria (tema, fidelidade, pedidos, pagamentos)

### Domínios Principais
| Entidade | Descrição |
|----------|-----------|
| **Tenant** | Cafeteria (configurações, tema, planos) |
| **Cliente** | Usuário final (pontos, tiers, histórico) |
| **Produto** | Cardápio (categorias, estoque, variantes) |
| **Pedido** | Balcão (status, itens, pagamento, delivery) |
| **Recompensa** | Programa de fidelidade (tipos, regras, limites) |
| **Resgate** | Resgates de recompensas (vouchers, auditoria) |

### Autenticação & Autorização
- JWT Access Token (24h) + Refresh Token (7 dias)
- Roles: `OWNER`, `GERENTE`, `ATENDENTE`, `CLIENTE`
- Method-level security (`@PreAuthorize`)

### API Endpoints (parciais)
```
POST   /api/auth/login           # Login
POST   /api/auth/refresh         # Renovar token
POST   /api/auth/register        # Registro inicial
GET    /api/tenants/{slug}       # Dados públicos da cafeteria
GET    /api/tenants/me           # Meu tenant (autenticado)
PUT    /api/tenants/me           # Atualizar configurações
GET    /api/tenants/me/dashboard # Stats do dashboard
```

---

## 🛠️ Como Rodar Localmente

### Pré-requisitos
- Java 21+
- Maven 3.9+
- Docker & Docker Compose (recomendado)
- SQL Server 2022 (ou usar H2 em dev)

### Opção 1: Docker Compose (Recomendado)
```bash
# Na raiz do projeto
docker-compose up -d

# Ver logs
docker-compose logs -f backend

# Parar
docker-compose down
```

### Opção 2: Maven (Dev com H2)
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Acesse:
# API: http://localhost:8080/api
# Swagger: http://localhost:8080/api/swagger-ui.html
# H2 Console: http://localhost:8080/api/h2-console (JDBC: jdbc:h2:mem:cafeteria_dev)
```

### Opção 3: Maven (Prod com SQL Server Local)
```bash
cd backend
# Configure .env com credenciais do SQL Server
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

---

## 🔧 Configuração

### Variáveis de Ambiente Principais

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `SPRING_PROFILES_ACTIVE` | Perfil ativo (dev/prod/test) | `dev` |
| `DATABASE_URL` | JDBC URL do SQL Server | - |
| `DATABASE_USER` | Usuário do banco | `sa` |
| `DATABASE_PASSWORD` | Senha do banco | - |
| `JWT_SECRET` | Chave Base64 (mín 32 chars) | **Obrigatório em prod** |
| `JWT_EXPIRATION` | Expiração access token (ms) | `86400000` (24h) |
| `CORS_ALLOWED_ORIGINS` | URLs do frontend | `http://localhost:3000` |
| `MAIL_*` | Configurações SMTP | - |
| `PIX_KEY` | Chave PIX da cafeteria | - |

### Perfis

| Perfil | Banco | Uso |
|--------|-------|-----|
| `dev` | H2 (memória) | Desenvolvimento local |
| `prod` | SQL Server | Produção |
| `test` | H2 (memória) | Testes automatizados |

---

## 📚 Documentação da API

- **Swagger UI**: `http://localhost:8080/api/swagger-ui.html`
- **OpenAPI JSON**: `http://localhost:8080/api/v3/api-docs`

---

## 🐳 Docker

### Build da Imagem
```bash
cd backend
docker build -t cafeaurora/backend:latest .
```

### Variáveis de Build
```dockerfile
# No Dockerfile (multi-stage)
# Stage 1: maven:3.9-eclipse-temurin-21 -> build
# Stage 2: eclipse-temurin:21-jre-alpine -> runtime
```

---

## 🧪 Testes

```bash
# Unitários + Integração
mvn test

# Com coverage (JaCoCo)
mvn verify jacoco:report

# Relatório em: target/site/jacoco/index.html
```

---

## 📦 Deploy

### Produção (Docker Compose + Reverse Proxy)
```yaml
# docker-compose.prod.yml
services:
  backend:
    image: cafeaurora/backend:latest
    environment:
      - SPRING_PROFILES_ACTIVE=prod
      - DATABASE_URL=jdbc:sqlserver://db:1433;...
      - JWT_SECRET=${JWT_SECRET}
    deploy:
      replicas: 2
      resources:
        limits:
          memory: 1G
    healthcheck:
      test: ["CMD", "wget", "--spider", "http://localhost:8080/api/actuator/health"]
```

### Health Checks
- `/api/actuator/health` - Liveness/Readiness
- `/api/actuator/health/liveness` - Kubernetes liveness
- `/api/actuator/health/readiness` - Kubernetes readiness

---

## 🔐 Segurança

### Checklist Produção
- [ ] `JWT_SECRET` forte (64+ chars Base64)
- [ ] `DATABASE_PASSWORD` forte
- [ ] HTTPS/TLS configurado (nginx/Cloudflare)
- [ ] CORS restrito aos domínios do frontend
- [ ] Rate limiting (nginx/Cloudflare)
- [ ] Logs estruturados (JSON) + agregação (ELK/Datadog)
- [ ] Backup automático do SQL Server
- [ ] Monitoramento (Prometheus + Grafana)

---

## 📝 Próximos Passos (TODO)

- [ ] Service layer completo (ClienteService, PedidoService, etc)
- [ ] WebSocket para balcão em tempo real
- [ ] Webhooks (Mercado Pago, WhatsApp, etc)
- [ ] Relatórios agendados (PDF/Excel)
- [ ] Cache Redis (produtos, configurações)
- [ ] Testes de integração com Testcontainers
- [ ] CI/CD GitHub Actions
- [ ] Feature flags (LaunchDarkly/Unleash)

---

## 📄 Licença

Proprietário - Café Aurora
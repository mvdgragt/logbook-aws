# Logbook - Körjournal

**Teknisk Projektledning - CAW24G**  
**Live:** https://logbook.vandergragt.eu  
**Michiel van der Gragt | Juni 2026**

---

## 1. Projektinformation

| Fält | Värde |
|------|-------|
| Projektets namn | Logbook - Körjournal |
| Projektets mål | Bygga en webbapplikation för körjournal åt min fru för hennes firmabil |
| Projektmedlemmar | Michiel van der Gragt (solo-projekt) |
| Klass | CAW24G |
| Termin | Vårterminen 2026, Termin 2 |
| GitHub | github.com/mvdgragt/logbook |
| Live URL | https://logbook.vandergragt.eu |

### 1.1 Tekniker

| Kategori | Tekniker |
|----------|----------|
| Backend | Spring Boot 4.0.6, Java 21, Spring Security, JWT |
| Databas | H2 (utveckling), PostgreSQL 16 (produktion) |
| ORM | Spring Data JPA, Hibernate |
| Frontend | React, Vite, TypeScript, TanStack Router, TanStack Query |
| Validering | Zod, React Hook Form |
| API-dokumentation | Swagger UI / SpringDoc OpenAPI |
| Containerisering | Docker, Docker Compose |
| Hosting | Coolify på Hetzner Cloud |
| Domän | vandergragt.eu (Inleed.se) |
| Versionshantering | Git, GitHub |
| CI/CD | GitHub Actions |
| Projektverktyg | GitHub Issues, GitHub Projects (Kanban) |
| Testning | JUnit 5, Spring Boot Test |

---

## 2. Arbetsprocess

### 2.1 Arbetsmetod

Projektet genomfördes med Scrum som agil projektmetodik. Arbetet delades upp i 6 sprintar med tydliga mål och leveranser per sprint. GitHub Issues användes som backlog och sprint-board, med milestones för varje sprint.

Eftersom projektet genomfördes som ett solo-projekt anpassades Scrum-rollerna:

- **Product Owner:** Michiel van der Gragt (definierade krav och prioriteringar)
- **Scrum Master:** Michiel van der Gragt (säkerställde processen)
- **Development Team:** Michiel van der Gragt (implementerade funktionalitet)

### 2.2 Git Flow

Projektet följde Git Flow med feature-branches för varje issue:

- `main` - stabil produktionskod
- `feature/*` - nya funktioner (en branch per issue)
- `fix/*` - buggfixar

Varje feature-branch mergades via Pull Request med beskrivning av vad som gjorts och vilka issues som stängdes.

### 2.3 Sprintöversikt

| Sprint | Fokus | Leveranser |
|--------|-------|-----------|
| Sprint 1 | Projektsetup | GitHub repo, Spring Boot, React+Vite, H2-databas, GitHub Actions CI |
| Sprint 2 | Datamodell och API | User/Car/Trip entiteter, REST API (CRUD), JUnit-tester |
| Sprint 3 | Frontend | Layout, Bilsida, Körningssida, TanStack Query, Zod-validering |
| Sprint 4 | Autentisering | JWT, Login/Register, JwtAuthFilter, användarspecifik data |
| Sprint 5 | Testning | Förbättrade JUnit-tester, GitHub Actions med test-rapport, UAT |
| Sprint 6 | Dokumentation och Deploy | Swagger, Docker, Coolify, PostgreSQL, README, Projektdokumentation |

---

## 3. Rollfördelning och arbetsfördelning

Projektet genomfördes som ett solo-projekt på grund av att ingen grupp var tillgänglig. Examinatorn Klas Hermodsson och kursföreståndaren Nicklas Lann Hagberg godkände detta upplägg via e-post.

| Roll | Ansvar och bidrag |
|------|------------------|
| Product Owner | Definierade produktbacklog, user stories och prioriteringar i GitHub Issues |
| Scrum Master | Planerade sprintar, följde upp progress i GitHub Projects Kanban-board |
| Utvecklare (Backend) | Spring Boot API, entiteter, JWT-autentisering, JUnit-tester, Swagger |
| Utvecklare (Frontend) | React-komponenter, TanStack Router/Query, Zod-formulärvalidering |
| DevOps | GitHub Actions CI/CD, Git Flow, Docker, Coolify-deploy |

---

## 4. Arbetslogg (Dagbok)

| Datum | Vad har gjorts? | Vad ska göras härnäst? | Problem som uppstått? |
|-------|----------------|----------------------|----------------------|
| 2026-06-03 | Satte upp GitHub-repo, skapade mappstruktur, lade till .gitignore. Skapade 6 GitHub Issues för Sprint 1 med labels och milestones. | Sätta upp Spring Boot-projekt | Inga |
| 2026-06-06 | Satte upp Spring Boot 4.0.6, React+Vite+TypeScript, H2-databas, GitHub Actions CI. | Skapa datamodeller | Maven wrapper saknades i CI. Java version-problem (release version 5). H2-konsolen blockerades av Spring Security. |
| 2026-06-07 | Skapade User, Car, Trip entiteter. REST API för bilar och körningar. JUnit-tester. | Frontend-komponenter | Spring Security blockerade /api/**. package org.springframework.data.jpa.repository saknades. |
| 2026-06-08 | Byggde React-frontend med TanStack Query och Zod. CarsPage och TripsPage. CORS-konfiguration. | JWT-autentisering | api.tsx vs api.ts namnproblem. Vite cache-problem. |
| 2026-06-09 | JWT-autentisering, login/register sidor, JwtAuthFilter, användarspecifik data. | Tester och dokumentation | DaoAuthenticationProvider API ändrat i Spring Boot 4.x. SecurityConfig i fel paket. jwt.secret saknades i YAML. |
| 2026-06-10 | Förbättrade JUnit-tester med mock-användare. AuthServiceTest. GitHub Actions test-rapport. UAT-testning. | Sprint 6 dokumentation | Merge-konflikter i target/. GitHub Actions permissions-fel. |
| 2026-06-11 | Swagger/OpenAPI, Docker (backend + frontend + compose), Coolify-deploy, PostgreSQL, README, projektdokumentation. | Lämna in | Inga nya problem |

---

## 5. Publiceringsplan

### 5.1 Arkitektur

Applikationen är containeriserad med Docker och publicerad via Coolify på Hetzner Cloud med domänen vandergragt.eu.

| Komponent | Teknologi | Beskrivning |
|-----------|-----------|-------------|
| Backend | Spring Boot + Docker | JAR i Docker-container, port 8080 |
| Frontend | React + Nginx + Docker | Multi-stage build, serveras via Nginx |
| Databas | PostgreSQL 16 (Docker) | Persistent volym för data |
| Hosting | Coolify på Hetzner Cloud | Self-hosted PaaS, automatisk HTTPS |
| Domän | vandergragt.eu (Inleed.se) | DNS pekar mot Hetzner-server |
| CI/CD | GitHub Actions | Bygger och testar vid varje push |

### 5.2 Docker-konfiguration

Projektet använder tre Docker-filer:

**Backend Dockerfile (multi-stage build):**
```dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/backend-*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Frontend Dockerfile (multi-stage build):**
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

**Docker Compose (root):**
```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: logbook
      POSTGRES_USER: logbook
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U logbook"]

  backend:
    build: ./backend
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/logbook
      SPRING_DATASOURCE_USERNAME: logbook
      SPRING_DATASOURCE_PASSWORD: ${DB_PASSWORD}
    depends_on:
      db:
        condition: service_healthy

  frontend:
    build:
      context: ./frontend
      args:
        VITE_API_URL: https://logbook.vandergragt.eu
    depends_on:
      - backend

volumes:
  postgres_data:
```

### 5.3 Deploy med Coolify

Steg för att deploya applikationen via Coolify:

1. Logga in på Coolify-instansen
2. Skapa nytt projekt och koppla GitHub-repo
3. Välj Docker Compose som deploy-metod
4. Sätt miljövariabler: `DB_PASSWORD`, `VITE_API_URL`
5. Konfigurera domän: `logbook.vandergragt.eu`
6. Coolify hanterar automatiskt SSL/HTTPS via Let's Encrypt
7. Klicka Deploy - Coolify bygger och startar containers

### 5.4 CI/CD Pipeline

GitHub Actions kör automatiskt vid varje push till main:

- Kör alla JUnit-tester
- Publicerar test-rapport
- Vid godkända tester triggas Coolify för automatisk deploy

---

## 6. Supportplan (VG)

### 6.1 Monitoring och loggning

- **Coolify Dashboard** - realtidsövervakning av containers
- **Docker logs** - applikationsloggar tillgängliga via Coolify
- **Spring Boot Actuator** - hälsokontroller på `/actuator/health`
- **GitHub Actions** - notifiering vid misslyckade byggen via e-post

### 6.2 Backup-strategi

**Databas (PostgreSQL i Docker):**
- Daglig backup av Docker-volymen `postgres_data`
- pg_dump för databas-snapshot:
```bash
pg_dump -U logbook logbook > backup.sql
```
- Backups lagras i molnlagring (S3 eller liknande)

**Kod:**
- All kod versionshanteras i GitHub
- Docker images taggas med version vid varje release

### 6.3 Bugghantering

1. Bugg rapporteras som GitHub Issue med label `bug`
2. Issue prioriteras och läggs i nästa sprint
3. Ny branch skapas: `bugfix/<beskrivning>`
4. Fix implementeras med tillhörande JUnit-test
5. Pull Request skapas och GitHub Actions kör tester
6. Merge till main och automatisk deploy via Coolify

### 6.4 Uppdateringsstrategi

- Kontinuerlig integration via GitHub Actions
- Zero-downtime deploy via Coolify (ny container startas innan gammal stoppas)
- Rollback möjlig via Coolify med ett klick
- Databasmigrering hanteras med `ddl-auto: update` i produktion

### 6.5 Säkerhet

- JWT-tokens med 24 timmars giltighetstid
- Lösenord hashade med BCrypt
- HTTPS via Let's Encrypt (automatiskt via Coolify)
- Miljövariabler för hemligheter - inga känsliga uppgifter i koden
- PostgreSQL exponeras inte publikt - endast intern Docker-kommunikation

---

## 7. Reflektion

Projektet genomfördes som ett solo-projekt vilket innebar utmaningar men också möjligheter. Utan en grupp att samarbeta med var det extra viktigt att ha en tydlig struktur med GitHub Issues, milestones och branches.

De största tekniska utmaningarna var:

- Spring Boot 4.x har ändrat API:er jämfört med 3.x, vilket krävde extra research
- JWT-integration med Spring Security tog tid att konfigurera korrekt
- Merge-konflikter i target/-mappen, vilket lärde mig vikten av korrekt .gitignore
- Docker multi-stage builds för att minimera image-storlek

Scrum-metoden fungerade väl även solo. Att dela upp arbetet i sprintar och issues gjorde det lättare att hålla fokus. GitHub Projects Kanban-board gav en tydlig överblick.

Valet av Coolify istället för AWS var ett bra beslut - enklare setup, lägre kostnad (~4 euro/månad på Hetzner) och lika professionellt resultat med automatisk HTTPS och zero-downtime deploys.

För framtida projekt skulle jag:

- Sätta upp .gitignore korrekt från dag 1
- Använda Docker från start för konsekvent miljö
- Implementera Swagger tidigare i projektet
- Lägga till Flyway för databasmigrering
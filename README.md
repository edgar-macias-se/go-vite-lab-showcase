<p align="center">
  <a href="#english">English</a> | <a href="#spanish">Español</a>
</p>

---

<h1 id="english">🏦 The Heist: Race Condition Lab Showcase</h1>

> **A Full Stack Proof of Concept demonstrating critical concurrency vulnerabilities (OWASP Top 10), implemented with Idiomatic Go and Micro-frontends.**

![Go Version](https://img.shields.io/badge/Go-1.22+-00ADD8?style=for-the-badge&logo=go)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Postgres](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker)
![Architecture](https://img.shields.io/badge/Design-Package--Oriented-orange?style=for-the-badge)

## 🎥 Demo
![The Heist Demo English](assets/en_anim.gif)

## 🎯 About the Project

This project is not just a security lab; it is a **Modern Software Engineering Showcase**. It simulates a banking platform ("The Vault") that allows users to redeem gift cards.

The objective is to demonstrate how an incorrect implementation of business logic in concurrent systems can lead to **Race Condition (Time-of-Check to Time-of-Use)** vulnerabilities, allowing an attacker to double or triple their funds.

### Why this Stack?
The project was built to demonstrate competencies in:
1.  **Backend (Go):** Package-oriented design (idiomatic), concurrency handling, and robust DB connection.
2.  **Frontend (React/Vite):** Micro-frontend architecture using Module Federation.
3.  **Infrastructure:** Service orchestration and transactional databases with Docker.

---

## 🏗️ System Architecture

The system follows **Clean Architecture** principles adapted to Go (Package-Oriented Design), ensuring decoupling and testability.

### Backend (`/backend`)
* **Core Logic (`internal/wallet/wallet.go`):** Contains the pure business logic. This is where the TOC/TOU vulnerability intentionally resides due to the lack of atomic locks.
* **Persistence (`internal/wallet/repository.go`):** SQL implementation with PostgreSQL.
* **Transport (`internal/wallet/handler.go`):** HTTP handlers using **Gin Framework**.
* **Platform (`internal/platform/`):** Cross-cutting infrastructure code (DB connection with `Retry` pattern for container resilience).

### Frontend (`/apps`)
Uses **Vite Module Federation** to split the application into domains:
* **Host (`lab-shell`):** The main shell that loads remotes.
* **Remotes:**
    * `docs`: Documentation module.
    * `wallet-manager`: The banking dashboard where the attack occurs.

---

## ⚡ The Vulnerability: Race Condition

The redemption endpoint (`Redeem`) checks the user's balance and then deducts the amount. However, it does not use transactions with `SERIALIZABLE` isolation or row locks (`SELECT ... FOR UPDATE`).

**The Attack Scenario ("The Turbo Attack"):**
1.  The user has **$100**.
2.  The attacker sends **15 simultaneous requests** to buy an item for $10.
3.  The server reads the balance for all 15 requests at almost the same time (all read $100).
4.  All validations pass.
5.  The server deducts $10 fifteen times.
6.  **Result:** The user spends $150 while only having $100.

---

## 🚀 How to Run It

The project is fully containerized. You only need Docker.

```bash
# 1. Clone the repository
git clone github.com:edgar-macias-se/go-vite-lab-showcase.git

# 2. Start the environment (Backend + Frontend + DB)
docker-compose up --build
```

Once started:

1. Open `http://localhost:3000` in your browser.
2. Go to the **Wallet Manager** section.
3. Use the **"LAUNCH TURBO ATTACK"** button to simulate the race condition and exploit the system.

---

## 📂 Code Structure

```text
.
├── apps/                   # Micro-frontends Monorepo
│   ├── lab-shell/          # Host Application (Container)
│   ├── docs/               # Documentation MFE
│   └── wallet-manager/     # Vulnerable MFE (Attack logic)
├── backend/
│   ├── cmd/server/         # Entry point (Dependency wiring)
│   └── internal/
│       ├── platform/       # DB drivers and utilities
│       └── wallet/         # FEATURE PACKAGE (Logic + Repo + Handler)
├── docker-compose.yml      # App + Postgres orchestration
└── Dockerfile              # Multi-stage build (Node -> Go -> Alpine)
```

---

## 🛠️ Technologies

* **Language:** Go (Golang) 1.22+
* **Web Framework:** Gin Gonic
* **Frontend:** React 18, TypeScript, Vite (Module Federation)
* **Database:** PostgreSQL 15 (Alpine)
* **Containerization:** Docker & Docker Compose

---

### 👨‍💻 Author

Developed as a demonstration of Full Stack and Application Security capabilities.

**Edgar (Homz) Macías** | [Portfolio](https://edgarmacias.com) | [LinkedIn](https://www.linkedin.com/in/edgar-macias-devcybsec/).

---

<p align="center">
  <a href="#english">English</a> | <a href="#spanish">Español</a>
</p>

<h1 id="spanish">🏦 The Heist: Race Condition Lab Showcase</h1>

> **Una prueba de concepto Full Stack demostrando vulnerabilidades de concurrencia críticas (OWASP Top 10), implementada con Arquitectura Idiomática en Go y Micro-frontends.**

![Go Version](https://img.shields.io/badge/Go-1.22+-00ADD8?style=for-the-badge&logo=go)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Postgres](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker)
![Architecture](https://img.shields.io/badge/Design-Package--Oriented-orange?style=for-the-badge)

## 🎥 Demo
![The Heist Demo Español](assets/es_anim.gif)

## 🎯 Sobre el Proyecto

Este proyecto no es solo un laboratorio de seguridad; es un **Showcase de Ingeniería de Software Moderno**. Simula una plataforma bancaria ("The Vault") que permite a los usuarios canjear tarjetas de regalo.

El objetivo es demostrar cómo una implementación incorrecta de la lógica de negocio en sistemas concurrentes puede llevar a vulnerabilidades de tipo **Race Condition (Time-of-Check to Time-of-Use)**, permitiendo a un atacante duplicar o triplicar sus fondos.

### ¿Por qué este Stack?
El proyecto fue construido para demostrar competencias en:
1.  **Backend (Go):** Diseño orientado a paquetes (idiomático), manejo de concurrencia y conexión robusta a DB.
2.  **Frontend (React/Vite):** Arquitectura de Micro-frontends usando Module Federation.
3.  **Infraestructura:** Orquestación de servicios y bases de datos transaccionales con Docker.

---

## 🏗️ Arquitectura del Sistema

El sistema sigue principios de **Clean Architecture** adaptados a Go (Package-Oriented Design), asegurando desacoplamiento y testabilidad.

### Backend (`/backend`)
* **Core Logic (`internal/wallet/wallet.go`):** Contiene la lógica pura del negocio. Aquí reside intencionalmente la vulnerabilidad TOC/TOU debido a la falta de bloqueos atómicos.
* **Persistence (`internal/wallet/repository.go`):** Implementación SQL con PostgreSQL.
* **Transport (`internal/wallet/handler.go`):** Manejadores HTTP usando **Gin Framework**.
* **Platform (`internal/platform/`):** Código de infraestructura transversal (conexión a DB con patrón `Retry` para resiliencia en contenedores).

### Frontend (`/apps`)
Utiliza **Vite Module Federation** para dividir la aplicación en dominios:
* **Host (`lab-shell`):** La carcasa principal que carga los remotos.
* **Remotes:**
    * `docs`: Módulo de documentación.
    * `wallet-manager`: El dashboard bancario donde ocurre el ataque.

---

## ⚡ La Vulnerabilidad: Race Condition

El endpoint de canje (`Redeem`) verifica el saldo del usuario y luego descuenta el monto. Sin embargo, no utiliza transacciones con aislamiento `SERIALIZABLE` ni bloqueos de fila (`SELECT ... FOR UPDATE`).

**El Escenario de Ataque ("The Turbo Attack"):**
1.  El usuario tiene **$100**.
2.  El atacante envía **15 peticiones simultáneas** para comprar un item de $10.
3.  El servidor lee el saldo para las 15 peticiones casi al mismo tiempo (todas leen $100).
4.  Todas las validaciones pasan.
5.  El servidor descuenta $10 quince veces.
6.  **Resultado:** El usuario gasta $150 teniendo solo $100.

---

## 🚀 Cómo Ejecutarlo

El proyecto está totalmente contenerizado. Solo necesitas Docker.

```bash
# 1. Clonar el repositorio
git clone github.com:edgar-macias-se/go-vite-lab-showcase.git

# 2. Levantar el entorno (Backend + Frontend + DB)
docker-compose up --build
```

Una vez iniciado:

1. Abre `http://localhost:3000` en tu navegador.
2. Ve a la sección **Wallet Manager**.
3. Usa el botón **"LAUNCH TURBO ATTACK"** para simular la condición de carrera y explotar el sistema.

---

## 📂 Estructura del Código

```text
.
├── apps/                   # Monorepo de Micro-frontends
│   ├── lab-shell/          # Aplicación Host (Container)
│   ├── docs/               # MFE de Documentación
│   └── wallet-manager/     # MFE Vulnerable (Lógica del ataque)
├── backend/
│   ├── cmd/server/         # Entry point (Wiring de dependencias)
│   └── internal/
│       ├── platform/       # Drivers de DB y utilidades
│       └── wallet/         # FEATURE PACKAGE (Logic + Repo + Handler)
├── docker-compose.yml      # Orquestación App + Postgres
└── Dockerfile              # Multi-stage build (Node -> Go -> Alpine)
```

---

## 🛠️ Tecnologías

* **Lenguaje:** Go (Golang) 1.22+
* **Framework Web:** Gin Gonic
* **Frontend:** React 18, TypeScript, Vite (Module Federation)
* **Base de Datos:** PostgreSQL 15 (Alpine)
* **Containerization:** Docker & Docker Compose

---

### 👨‍💻 Autor

Desarrollado como demostración de capacidades Full Stack y Seguridad de Aplicaciones.

**Edgar (Homz) Macías** | [Portfolio](https://edgarmacias.com) | [LinkedIn](https://www.linkedin.com/in/edgar-macias-devcybsec/).
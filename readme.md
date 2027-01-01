# Automated Bug Tracking System

A full-stack bug tracking application built with a **Java / Spring Boot** backend, a **React (Vite)** frontend, and **Docker** support.

> **Note:** This README was generated from the repository's directory structure. Please verify placeholder values (such as database details, exact ports, and environment variable names) against your local `application.properties`, `docker-compose.yml`, `.env.example`, `pom.xml`, and `frontend/package.json`.

---

## Features

- **Bug Management** — Create, view, and manage bugs through a clean web interface (`BugForm`, `BugTable`, `BugRow`, and status `Message` components).
- **Layered REST API Backend** — Organized with Spring Boot controller, service, repository, and model layers (`BugController`, `BugService`, `BugRepository`, `Bug`).
- **Containerized Setup** — Ready to run with `Dockerfile` and `docker-compose.yml`.
- **Maven Wrapper Included** — Build and run the backend consistently using `./mvnw` or `mvnw.cmd`.

---

## Tech Stack

- **Backend:** Java, Spring Boot, Maven (`pom.xml`)
- **Frontend:** React, Vite (`frontend/vite.config.js`), ESLint (`frontend/eslint.config.js`)
- **Containerization:** Docker & Docker Compose (`Dockerfile`, `docker-compose.yml`)

---

## Project Structure

```text
automated-bug-tracking-system/
├── .env.example
├── .gitattributes
├── .gitignore
├── .mvn/wrapper/maven-wrapper.properties
├── Dockerfile
├── docker-compose.yml
├── LICENSE
├── mvnw / mvnw.cmd
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/bugtracker/backend/
│   │   │   ├── BackendApplication.java
│   │   │   ├── controller/BugController.java
│   │   │   ├── model/Bug.java
│   │   │   ├── repository/BugRepository.java
│   │   │   └── service/BugService.java
│   │   └── resources/application.properties
│   └── test/
│       └── java/com/bugtracker/backend/
│           └── BackendApplicationTests.java
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── eslint.config.js
    └── src/
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── main.jsx
        ├── components/
        │   ├── BugForm.jsx
        │   ├── BugRow.jsx
        │   ├── BugTable.jsx
        │   └── Message.jsx
        └── services/
            └── bugService.js
```

---

## Getting Started

### Prerequisites

- **Java JDK** (version specified in `pom.xml`)
- **Node.js & npm** (for the React/Vite frontend)
- **Docker & Docker Compose** (optional, for containerized deployment)

### 1. Clone the Repository

```bash
git clone https://github.com/mdpraneel-ai/automated-bug-tracking-system.git
cd automated-bug-tracking-system
```

### 2. Configure Environment Variables

Copy the example environment file and update the values for your environment:

```bash
cp .env.example .env
```

*(On Windows PowerShell: `Copy-Item .env.example .env`)*

---

## Running the Application

### Option A: Using Docker Compose

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

### Option B: Running Locally

#### Backend (Spring Boot)

On Linux / macOS:
```bash
./mvnw spring-boot:run
```

On Windows:
```powershell
.\mvnw.cmd spring-boot:run
```

To run backend tests:
```bash
./mvnw test
```

#### Frontend (React + Vite)

Open a new terminal and run:

```bash
cd frontend
npm install
npm run dev
```

To build the frontend for production:
```bash
npm run build
```

---

## Configuration Files

- **`src/main/resources/application.properties`** — Spring Boot server and data source configuration.
- **`.env.example`** — Template for environment variables used in local/Docker setups.
- **`frontend/src/services/bugService.js`** — Frontend API client configuration for communicating with the backend.

---

## License

This project is licensed under the terms of the [LICENSE](LICENSE) file in this repository.

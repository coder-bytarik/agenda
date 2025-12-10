# 📅 Agenda (Full Stack)

A modern, responsive "Master-Detail" time management application built with **React**, **TypeScript**, and **.NET Core (Web API)**. It features full **PostgreSQL** database integration for persistent data storage.

## 🚀 Features

- **Full Stack Architecture:** Completely decoupled Frontend and Backend communicating via REST API.
- **Master-Detail Layout:** Seamlessly view the monthly calendar, daily task lists, and task details on a single screen.
- **Data Persistence:** All tasks are stored securely in a PostgreSQL database using Entity Framework Core.
- **Developer Experience:** Runs both client and server with a **single command** using `concurrently`.
- **Modern UI/UX:** Built with Tailwind CSS, featuring loading states and responsive design.
- **CRUD Operations:** Create, Read, Update, and Delete tasks efficiently.

## 🛠️ Tech Stack

### Frontend

- **Framework:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Build Tool:** Vite

### Backend

- **Framework:** ASP.NET Core 10 Web API
- **Language:** C#
- **ORM:** Entity Framework Core
- **Database:** PostgreSQL (Npgsql)

## ⚙️ Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository

```bash
git clone [https://github.com/YOUR_USERNAME/agenda.git](https://github.com/YOUR_USERNAME/agenda.git)
cd agenda
```

### 2\. Install Dependencies

You need to install dependencies for the root runner and the frontend React app.

```bash
# Install root dependencies (concurrently)
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3\. Database Setup (PostgreSQL)

Update the connection string and create the database.

1.  Open `backend/appsettings.json`.
2.  Update the **ConnectionStrings** section with your PostgreSQL password:
    ```json
    "ConnectionStrings": {
      "DefaultConnection": "Host=localhost;Port=5432;Database=myAgendaDb;Username=postgres;Password=YOUR_PASSWORD"
    }
    ```
3.  Run the migrations:
    ```bash
    cd backend
    dotnet ef database update
    cd ..
    ```

### 4\. Run the Application

Start both the Backend API and Frontend Application with a single command from the root directory:

```bash
npm run dev
```

## 🌐 Endpoints

Once the application is running, you can access:

- **Frontend (App):** [http://localhost:5173](https://www.google.com/search?q=http://localhost:5173)
- **Backend (Swagger UI):** [http://localhost:5189/swagger](https://www.google.com/search?q=http://localhost:5189/swagger)
- **API Endpoint:** [http://localhost:5189/api/agendatasks](https://www.google.com/search?q=http://localhost:5189/api/agendatasks)

<!-- end list -->

```

```

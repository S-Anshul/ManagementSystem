
# Home Assignment 2: Mini Project Manager

[cite\_start]This is an advanced full-stack web application that functions as a minimal project management system[cite: 45, 47]. [cite\_start]It is designed to assess a candidate's ability to implement a comprehensive solution, including user authentication, entity relationships, routing, and a modular code structure[cite: 45].

[cite\_start]This assignment is worth **20 credits**[cite: 44].

## ✨ Core Features

  * [cite\_start]**User Authentication:** Users can register and log in using JWT (JSON Web Tokens)[cite: 51].
  * [cite\_start]**Data Isolation:** Once logged in, users can only access and manage their own projects and tasks[cite: 52].
  * [cite\_start]**Project Management:** Authenticated users can create, view, and delete their projects[cite: 53, 89].
      * [cite\_start]Projects have a required title (3-100 characters) and an optional description[cite: 53, 55].
  * [cite\_start]**Task Management:** Within each project, users can add, update, delete, and toggle the completion status of tasks[cite: 58, 90, 91].
      * [cite\_start]Tasks have a required title, an optional due date, and a completion status[cite: 59, 60, 61].

-----

## 💻 Tech Stack

### Backend (C\# .NET 8)

  * [cite\_start]**Framework:** .NET 8 Core with Entity Framework Core[cite: 64].
  * [cite\_start]**Authentication:** JWT (JSON Web Tokens)[cite: 66].
  * [cite\_start]**Database:** In-memory storage or SQLite[cite: 65].
  * [cite\_start]**Validation:** `DataAnnotations` for model validation[cite: 67].
  * [cite\_start]**Architecture:** Follows separation of concerns (e.g., using DTOs, services, and models)[cite: 68].

### Frontend (React + TypeScript)

  * [cite\_start]**Library:** React[cite: 83].
  * [cite\_start]**Language:** TypeScript[cite: 83].
  * [cite\_start]**Routing:** React Router for page navigation[cite: 94].
  * **State Management:** React Hooks.
  * [cite\_start]**Authentication:** Stores and reuses JWT for all authenticated API requests[cite: 93].
  * [cite\_start]**UI:** Form validation and error handling[cite: 92].

-----

## 🗺️ Application Structure

The frontend is a single-page application with at least three distinct views:

1.  [cite\_start]**Login/Register Page**[cite: 85]: Handles user authentication.
2.  [cite\_start]**Dashboard**[cite: 86]: The main page after login, listing all the user's projects.
3.  [cite\_start]**Project Details Page**[cite: 87]: A dynamic page that displays the details and task list for a specific project.

-----

## 🚀 API Endpoints

The backend provides a RESTful API with the following endpoints:

### Authentication

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | [cite\_start]Registers a new user[cite: 71]. |
| `POST` | `/api/auth/login` | [cite\_start]Logs in a user and returns a JWT[cite: 72]. |

### Projects

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/projects` | [cite\_start]Gets all projects for the authenticated user[cite: 74]. |
| `POST` | `/api/projects` | [cite\_start]Creates a new project for the user[cite: 75]. |
| `GET` | `/api/projects/{id}` | [cite\_start]Gets a single project by its ID[cite: 76]. |
| `DELETE` | `/api/projects/{id}` | [cite\_start]Deletes a project by its ID[cite: 77]. |

### Tasks

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/projects/{projectId}/tasks` | [cite\_start]Adds a new task to a specific project[cite: 79]. |
| `PUT` | `/api/tasks/{taskId}` | [cite\_start]Updates an existing task (e.g., title, status)[cite: 80]. |
| `DELETE` | `/api/tasks/{taskId}` | [cite\_start]Deletes a task by its ID[cite: 81]. |

-----

## 🌟 Required Enhancements

This project includes several required enhancements that build upon the core features.

### [cite\_start]1. Smart Scheduler API (10 Credits) [cite: 98, 103]

[cite\_start]This is a special endpoint designed to help users plan their work automatically[cite: 99]. [cite\_start]It accepts a list of tasks with dependencies and returns a recommended, logical order for their completion[cite: 113].

  * [cite\_start]**Endpoint:** `POST /api/v1/projects/{projectId}/schedule` [cite: 101]
  * [cite\_start]**Input:** A JSON array of tasks, each with a `title`, `estimatedHours`, `dueDate`, and a `dependencies` array (listing the titles of tasks that must be completed first)[cite: 104, 106, 107, 109, 110].
  * [cite\_start]**Output:** A JSON object containing a `recommendedOrder` array, which lists the task titles in a valid sequence[cite: 113].

### 2\. General UI/UX Enhancements

  * [cite\_start]**Feedback:** Loading indicators and user feedback messages are implemented for all asynchronous actions (e.g., fetching data, submitting forms)[cite: 115].
  * [cite\_start]**Responsiveness:** The application features a mobile-friendly design[cite: 116].

### 3\. Deployment (Bonus)

  * [cite\_start]**Backend:** The .NET API is deployed to a hosting service like **Render**[cite: 117].
  * [cite\_start]**Frontend:** The React application is deployed to a service like **Vercel**[cite: 117].
  * [cite\_start]*(A link to the live deployment is included as a bonus)*[cite: 120].

-----

## 🛠️ Getting Started

Instructions for running the project locally.

### Prerequisites

  * [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
  * [Node.js](https://nodejs.org/) (which includes npm)
  * (Optional) [SQLite](https://www.sqlite.org/index.html) tools, if SQLite is used over in-memory.

### Backend

1.  Clone the repository.
2.  Navigate to the backend solution/project directory.
3.  Restore the .NET dependencies:
    ```bash
    dotnet restore
    ```
4.  Run the application (this will also apply any EF Core migrations if using SQLite):
    ```bash
    dotnet run
    ```
5.  The API will now be running (typically on `http://localhost:5000` or `https://localhost:7001`).

### Frontend

1.  In a new terminal, navigate to the frontend project directory.
2.  Install the Node.js dependencies:
    ```bash
    npm install
    ```
3.  Start the React development server:
    ```bash
    npm start
    ```
4.  The application will open automatically in your browser (typically at `http://localhost:3000`).

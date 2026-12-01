# Student Study Planner

## Project Description

The Student Study Planner is a web application designed to help students organise and manage their academic tasks. Users can create, edit and delete tasks, track their progress, set priorities and deadlines, and view their workload through a calendar and charts.

## Prerequisites

Before running the application, make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

## Installation

1. Clone or download the project repository.
2. Open a terminal in the project's root directory.
3. Install the backend dependencies:

   ```bash
   cd server
   npm install
   ```

4. Install the frontend dependencies:

   ```bash
   cd ../study-planner-frontend
   npm install
   ```

## Running the Application

The backend server and frontend must be started in separate terminals.

### 1. Start the Backend Server

Open a terminal and navigate to the server directory:

```bash
cd server
```

Start the backend:

```bash
npm start
```

The backend API should be available at:

`http://localhost:3000`

### 2. Start the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd study-planner-frontend
```

Start the Vite development server:

```bash
npm run dev
```

Vite will display a local development URL in the terminal, usually:

`http://localhost:5173`

Open this URL in your web browser to use the application.

## Building the Frontend

To check and build the frontend for production, navigate to the frontend directory and run:

```bash
npm run build
```

## User Profile

When you open the application in the browser you can then click Register, provide your own details and then log in, creating your own user profile.

## Technologies Used

- React
- Vite
- JavaScript
- Node.js
- Express
- CSS
- Recharts


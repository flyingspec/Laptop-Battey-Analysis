# Real-Time Laptop Battery Analytics Dashboard 🔋

A sleek, local web-based dashboard that provides real-time battery health insights, capacity metrics, degradation analysis, and historical trends. Built with a Python/FastAPI backend and a React/Vite frontend featuring a premium dark glassmorphism design.

![Battery Dashboard UI](https://img.shields.io/badge/UI-Dark_Glassmorphism-0f172a?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi)
![Frontend](https://img.shields.io/badge/Frontend-React_Vite-61DAFB?style=flat-square&logo=react)

---

## 🌟 Key Features

*   **Real-Time Monitoring:** Live tracking of battery percentage, charging status, and estimated time remaining.
*   **Deep Health Analytics:** Dynamically calculates actual battery health (%) and wear level by comparing your *Full Charge Capacity* against the *Design Capacity*.
*   **Historical Trend Visualization:** Beautiful area charts using Recharts that plot your battery's charge and capacity trends over time.
*   **Smart AI Suggestions:** Rule-based heuristics that analyze your charging patterns and wear level to give you actionable advice (e.g., when to unplug to prevent micro-cycling).
*   **Zero Cloud Dependency:** Completely local! Your system data never leaves your machine.

---

## 🏗️ Architecture

The application is split into two lightweight services:
1.  **Backend (`/backend`)**: A Python FastAPI server that utilizes `psutil` and Windows `powercfg` reports to extract highly accurate battery metrics. It continuously polls and stores history in a local SQLite database.
2.  **Frontend (`/frontend`)**: A React application bootstrapped with Vite that consumes the local API and presents the data through a visually stunning dashboard.

---

## 🚀 Getting Started

### Prerequisites
*   [Python 3.8+](https://www.python.org/downloads/)
*   [Node.js 16+](https://nodejs.org/en/)
*   Windows OS (for `powercfg` compatibility)

### 1. Start the Backend

Open a terminal, navigate to the `backend` directory, install dependencies, and start the FastAPI server:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt  # Or install fastapi uvicorn psutil sqlalchemy
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend

Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the Vite dev server:

```powershell
cd frontend
npm install
npm run dev
```

### 3. View the Dashboard
Open your browser and navigate to `http://localhost:5173`. 

---

## 🧠 Future Enhancements

*   **ML Battery Prediction:** Implement linear regression to predict battery health degradation over the next 30 days.
*   **Cross-Platform Support:** Expand OS support beyond Windows to macOS and Linux.
*   **Desktop App:** Package the dashboard via Electron or Tauri for a native desktop experience.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

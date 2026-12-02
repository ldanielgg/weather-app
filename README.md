# Raincheck

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&style=flat-square)
![JavaScript](https://shields.io/badge/JavaScript-F7DF1E?logo=JavaScript&logoColor=000&style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white&style=flat-square)
![Express.js](https://img.shields.io/badge/Express.js-0F0F0F?logo=express&logoColor=white&style=flat-square)
![Visual Crossing](https://img.shields.io/badge/API-Visual_Crossing-C46B05?logo=openmeteo&logoColor=white&style=flat-square)

Raincheck is a simple weather displayer built with React, Javascript, and Express.

## Screenshot

| ![Landing Page](/assets/readme/landing-page.png) |
|:---:|
| **Landing Page** |

## Tech Stack

* **Frontend:** React, JavaScript, Vite
* **Backend:** Node.js, Express.js
* **Weather API:** Visual Crossing
* **Development Tools:** Git, GitHub

## Setup Instructions

### Prerequisites

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/ldanielgg/weather-app.git
    cd weather-app
    ```
2.  **Set Up the Frontend:**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    The frontend development server will be available at the local URL shown in your terminal, typically http://localhost:5173
    
4.  **Set Up the Backend:**\
   Open a separate terminal:
    ```bash
    cd backend
    npm install
    npm run dev
    ```
    The backend API will be available at http://127.0.0.1:3000
    
6.  **Verify the Backend:**\
   Check for the status to be "ok": http://localhost:3000/api/health
# 🧠 AI Mentor Chatbot (MERN & Gemini Vision)

[![MERN Stack](https://img.shields.io/badge/MERN-Stack-blue.svg)](https://www.mongodb.com/mern-stack)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-38B2AC.svg)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini-orange.svg)](https://deepmind.google/technologies/gemini/)

A premium, full-stack AI Mentorship application designed to help developers level up their engineering careers. Built with the **MERN** stack and integrated with **Google Gemini 2.5 Flash** for high-speed, multimodal AI capabilities (Text + Vision).

---

## 🚀 Key Features

### 1. **AI Mentorship & Vision**
*   **Multimodal AI**: Upload images (screenshots of code, diagrams, error messages) and the AI Mentor will analyze them using Gemini's Vision API.
*   **Expert Guidance**: Specialized in coding roadmaps, career prep, and deep technical explanations.
*   **Context-Aware Chat**: Each session maintains its own history for continuous mentorship.

### 2. **Rich User Experience**
*   **Premium UI**: A sleek, high-fidelity dark mode interface built with **Tailwind CSS v4** and **Glassmorphism**.
*   **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
*   **Framer Motion**: Smooth micro-animations and transitions between features.

### 3. **Profiles & Attachments**
*   **Profile Management**: Update your name and upload a custom avatar.
*   **File Uploads**: Attach text, logs, or PDFs to your chat sessions for deeper analysis.
*   **Disk Storage**: Modular file handling currently stored on disk (modularly designed for Cloudinary extension).

### 4. **Enterprise Auth**
*   **Secure Authentication**: JWT-based signup and login.
*   **Forgot Password**: Secure token-based password recovery flow with simulated email console logging (ready for SMTP integration).

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, Vite, Tailwind CSS v4, Framer Motion, Lucide-React, React Markdown |
| **Backend** | Node.js, Express, MongoDB (Mongoose), Multer, Nodemailer, @google/genai |
| **Auth** | JSON Web Tokens (JWT), BcryptJS, Crypto |
| **Icons & Media** | Lucide-React, Generative Icons |

---

## 📦 Getting Started

### Prerequisites
*   Node.js (v18+)
*   MongoDB installed locally (or an Atlas URI)
*   **Google Gemini API Key** (Get it at [Google AI Studio](https://aistudio.google.com/))

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/yourusername/ai-mentor-chatbot.git
    cd ai-mentor-chatbot
    ```

2.  **Backend Setup**
    ```bash
    cd backend
    npm install
    ```
    Create a `backend/.env` file:
    ```env
    PORT=5001
    MONGO_URI=mongodb://127.0.0.1:27017/ai-mentor
    JWT_SECRET=your_jwt_secret_here
    GEMINI_API_KEY=your_google_gemini_api_key
    NODE_ENV=development
    ```
    Start backend: `npm run dev`

3.  **Frontend Setup**
    ```bash
    cd ../frontend
    npm install
    ```
    Create a `frontend/.env` file:
    ```env
    VITE_API_URL=http://localhost:5001/api
    ```
    Start frontend: `npm run dev`

---

## 📂 Project Structure

```text
├── backend/
│   ├── src/
│   │   ├── config/       # Database & Cloud configurations
│   │   ├── controllers/  # Route logic handlers
│   │   ├── middleware/   # Auth, Error, & Multer logic
│   │   ├── models/       # Mongoose Schemas
│   │   ├── routes/       # API Endpoint definitions
│   │   ├── services/     # AI & File delivery services
│   │   └── utils/        # Token & Email generators
│   └── uploads/          # Profile & Chat file storage
└── frontend/
    ├── src/
    │   ├── components/   # Atomic UI & Layout components
    │   ├── context/      # Auth & Chat state providers
    │   ├── pages/        # Main route views
    │   └── services/     # Axios API instances
```

---

## 🛡️ License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements.

---

*Built with ❤️ by Karthik Gouda*

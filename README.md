# 🌟 AI Life Concierge

> **Your Life, Masterfully Orchestrated.**

## 1. 📖 Project Overview

**AI Life Concierge** is a production-ready, full-stack SaaS application designed to be your personalized intelligent assistant.

Moving beyond standard chatbots, this platform deeply understands your unique profile to orchestrate your daily life. By combining advanced AI-based personalization with real-time data streams (including live finance and news APIs), it provides proactive insights, tailored news feeds, and data-backed decision-making assistance—all wrapped in a stunning, interactive 3D user experience.

---

## 2. ✨ Features

### 👤 User Profiling (AI Onboarding)

- **Conversational Setup:** A frictionless chat interface that seamlessly extracts your profession, income tier, risk tolerance, and life goals.
- **Dynamic Adaptation:** The AI learns and updates your profile parameters dynamically based on your ongoing interactions.

### 💬 AI Chat Assistant

- **Context-Aware Interactions:** Engage with a highly intelligent assistant that remembers your goals constraints in every conversation.
- **Decision Engine Interface:** Ask complex questions (e.g., "Should I invest in this tech stock right now?") and get data-backed, tailored recommendations.

### 📊 Personalized Dashboard

- **Unified Intelligence:** A visually stunning hub combining your curated news, financial updates, and core AI recommendations.
- **Smart Alerts:** Proactive notifications for market movements and breaking news relevant to your portfolio.

### 📈 Finance Insights & News Intelligence

- **Real-Time Data Fetching:** Directly integrates with financial APIs to surface live stock data and market summaries.
- **Curated News Feeds:** Analyzes thousands of articles to deliver a personalized daily briefing aligned perfectly with your interests.

### 🧠 Multi-Agent RAG System

- **Agentic Workflows:** Dedicated AI agents handle profiling, financial analysis, and news summarization independently.
- **RAG Architecture:** Leverages external live data and injects it securely into the LLM context window for highly accurate, up-to-date responses.

---

## 3. 🛠️ Tech Stack

**Frontend**

- **Next.js (14+)**: React framework using App Router for absolute performance.
- **React**: Modern component-based architecture.
- **Tailwind CSS (v4)**: Utility-first styling with premium glassmorphism utilities.
- **Three.js & GSAP**: High-performance interactive 3D particle Canvas and timeline animations.

**Backend**

- **FastAPI (Python 3.10+)**: Ultra-fast async Python framework.
- **SQLAlchemy & Alembic**: ORM and database migrations.
- **Google Generative AI / OpenAI**: Core LLM providers.
- **LangChain / Custom Agents**: For routing LLM prompts and multi-agent interaction.
- **yfinance & NewsAPI / GNews**: Live external data consumption APIs.

**Database Layer**

- **PostgreSQL (v14+)**: Primary relational data store.
- **Redis**: Caching layer for lightning-fast API responses and temporary data storage.

---

## 4. 📂 Folder Structure

```text
ai-life-concierge/
├── frontend/        # Next.js Application (React, Tailwind, Three.js)
├── backend/         # FastAPI Server (Routes, Core Logic, AI Services)
├── database/        # PostgreSQL & Redis Docker Compose and Schema Docs
└── docs/            # Architecture diagrams and API documentation
```

- **`frontend/`**: Contains the Next.js UI, global styles, animation components (`GSAP`/`Three.js`), and Axios API lib.
- **`backend/`**: Contains the FastAPI application, divided into `app/api/endpoints`, `app/core/security`, `app/models`, and `app/services` (AI, Finance, News).
- **`database/`**: Contains configuration files like `docker-compose.yml` to spin up PostgreSQL and Redis.
- **`docs/`**: Useful artifacts related to the deployment and architecture logic of the platform.

---

## 5. 🔐 Environment Variables

Create a `.env` file in your `backend/` directory referencing the following template:

```env
# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ai_concierge

# Caching
REDIS_URL=redis://localhost:6379/0

# External APIs
FINANCE_API_KEY=your_finance_api_key_here
NEWS_API_KEY=your_news_api_key_here
GEMINI_API_KEY=your_gemini_or_openai_api_key_here
```

Create a `.env.local` in your `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

---

## 6. 🚀 Installation & Setup Guide

### Backend

1. **Setup Database Models:**
   Start the PostgreSQL and Redis containers:
   ```bash
   docker-compose up -d
   ```
2. **Setup Virtual Environment:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
4. **Run Server:**
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

### Frontend

1. **Install Dependencies:**
   ```bash
   cd frontend
   npm install
   ```
2. **Run Dev Server:**
   ```bash
   npm run dev
   ```
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 7. 🏗️ How It Works (Architecture)

1. **User Onboarding Flow:** A new user lands on the Next.js frontend and engages with the AI Chat Onboarding. The backend `AIAgentManager` secretly extracts entities (like risk tolerance and goals) directly from the natural conversation.
2. **Personalized Context Generation:** Upon generating a profile in PostgreSQL, the backend dynamically fetches specific stock tickers and news segments based _only_ on the user's mapped interests.
3. **RAG Processing:** If the user asks a financial question, the `FinanceAgent` fetches live data via `yfinance`, marries it with the user's risk profile, and passes it to the LLM (Gemini/OpenAI) to generate a highly customized response.
4. **Display Output:** The frontend resolves the response natively inside the Dashboard's Chatbot widget, utilizing GSAP for seamless component transitions.

---

## 8. 💻 Screens / UI Description

- **Landing Page:** A visually striking Hero section layered over an interactive, mouse-tracking Three.js 3D point cloud. Uses highly curated typography and animated call-to-action buttons.
- **Onboarding:** A sleek, minimal chat window resembling modern AI models. It uses smooth scroll and staggered message loading animations.
- **Dashboard:** A unified glassmorphism command center. Contains modular cards showcasing personalized news feeds, real-time green/red stock tickers, and an overlay Chat Interface for immediate access to the Decision Engine.

---

## 9. 🔮 Future Improvements

- **Voice AI:** Integration with WebRTC and TTS systems for conversational voice interactions.
- **Mobile App:** A React Native port of the dashboard tailored specifically for iOS/Android ecosystems.
- **Advanced Analytics:** Detailed, customizable charts mapping user portfolio growth projections over time using historical backend data.

---

## 10. 🤝 Contribution Guide

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 11. 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

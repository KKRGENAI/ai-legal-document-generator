# AI Legal Document Generator

> An educational project by **[KKR GenAI Innovations](https://kkrgenaiinnovations.com/)** — Empowering students to build real-world AI applications.

---

## What This Project Does

This is a **full-stack AI application** that generates legal documents automatically from a short text description. You type a brief case description, and the AI produces a complete legal document for you.

**Perfect for students learning:**
- Full-stack web development (React + Node.js)
- AI/ML model integration (Python + HuggingFace)
- REST API design
- Real-world project architecture

---

## How It Works (Architecture)

```
You (Browser)
    │
    ▼
React Frontend  ──POST /generate-doc──▶  Express API (Node.js)
                                              │
                                              ├── Fetches case info
                                              ├── Builds AI prompt
                                              │
                                              └──POST /generate──▶  Python AI Server
                                                                          │
                                                                          └── GPT-2 model generates document
                                                                          │
                                              ◀── Returns document text ──┘
                                              │
React Frontend  ◀── Shows document ──────────┘
```

**In plain English:**
1. You fill in a form on the website with case details
2. The React app sends that data to a Node.js server
3. Node.js builds a prompt and asks a Python AI server to generate text
4. The Python server runs a GPT-2 language model and returns the document
5. The website shows you the finished legal document

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React + TypeScript + Vite | User interface |
| Styling | Tailwind CSS + Ant Design | Beautiful UI components |
| Backend API | Node.js + Express | Handles requests & logic |
| Database | MySQL | Stores case data |
| AI Service | Python + Flask | Runs the GPT-2 AI model |
| AI Model | HuggingFace Transformers | Text generation |

---

## Project Folder Structure

```
ai-legal-document-generator/
│
├── frontend/               ← React app (what users see)
│   ├── src/
│   │   ├── pages/          ← Login page, Dashboard, etc.
│   │   ├── components/     ← Reusable UI parts (Sidebar, Forms)
│   │   ├── providers/      ← Authentication & state management
│   │   └── utilities/      ← Helper functions
│   └── package.json
│
├── server-express/         ← Node.js backend (the brain)
│   ├── src/
│   │   ├── routes/         ← API endpoints (/generate-doc, /login, etc.)
│   │   ├── controllers/    ← Business logic
│   │   ├── models/         ← Database structure
│   │   └── services/       ← Core services
│   └── package.json
│
└── server-python/          ← Python AI server (the AI engine)
    ├── main.py             ← Flask app + GPT-2 model
    └── requirements.txt    ← Python dependencies
```

---

## Step-by-Step Setup Guide for Students

> Follow these steps **in order**. Each step builds on the previous one.

### Prerequisites (Install These First)

Before starting, make sure you have these installed on your computer:

| Tool | Download Link | Check if installed |
|------|-------------|-------------------|
| Node.js (v18+) | [nodejs.org](https://nodejs.org) | `node --version` |
| Python (3.8+) | [python.org](https://python.org) | `python --version` |
| Git | [git-scm.com](https://git-scm.com) | `git --version` |
| MySQL | [mysql.com](https://www.mysql.com/downloads/) | `mysql --version` |

---

### Step 1 — Download the Project

Open your terminal (Command Prompt / PowerShell / Git Bash) and run:

```bash
git clone https://github.com/KKRGENAI/ai-legal-document-generator.git
cd ai-legal-document-generator
```

You should now see three folders: `frontend/`, `server-express/`, `server-python/`

---

### Step 2 — Set Up the Python AI Server

The AI server uses GPT-2 from HuggingFace. This is the core AI engine.

```bash
# Navigate to the Python server folder
cd server-python

# (Recommended) Create a virtual environment to keep things clean
python -m venv venv

# Activate it:
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install the required Python packages
pip install -r requirements.txt
```

> **Note:** Installing PyTorch and Transformers may take a few minutes. This is normal!

**Start the Python server:**
```bash
python main.py
```

You should see:
```
 * Running on http://127.0.0.1:8000
```

Keep this terminal open. The AI server is now running on **port 8000**.

---

### Step 3 — Set Up the Express (Node.js) Backend

Open a **new terminal** (keep the Python server running):

```bash
# Navigate to the Express server folder
cd server-express

# Install Node.js packages
npm install
```

**Create a `.env` file** in the `server-express/` folder with this content:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=legal_doc_db
JWT_SECRET=your_secret_key_here
PYTHON_SERVER_URL=http://localhost:8000
```

> Replace `your_mysql_password` with your actual MySQL password.
> Replace `your_secret_key_here` with any random string (e.g., `kkrgenai2024secret`).

**Set up the MySQL database:**
```sql
CREATE DATABASE legal_doc_db;
```

**Start the Express server:**
```bash
npm run dev
```

You should see:
```
🚀 Server listening at http://localhost:5000
```

Keep this terminal open too. The backend is now running on **port 5000**.

---

### Step 4 — Set Up the React Frontend

Open a **third terminal**:

```bash
# Navigate to the frontend folder
cd frontend

# Install Node.js packages
npm install
```

**Create a `.env` file** in the `frontend/` folder:

```env
VITE_SECRET_KEY=your_secret_key_here
VITE_API_URL=http://localhost:5000
```

> Use the same `your_secret_key_here` value you used for the backend.

**Start the React development server:**
```bash
npm run dev
```

You should see:
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

---

### Step 5 — Open the Application

Open your browser and go to:
```
http://localhost:5173
```

You should see the **AI Legal Document Generator** homepage!

---

## Running All Three Servers — Summary

You need **3 terminals open** at the same time:

| Terminal | Command | Port |
|----------|---------|------|
| Terminal 1 | `cd server-python && python main.py` | 8000 |
| Terminal 2 | `cd server-express && npm run dev` | 5000 |
| Terminal 3 | `cd frontend && npm run dev` | 5173 |

---

## How to Use the Application

1. **Visit** `http://localhost:5173`
2. **Register / Log in** with your credentials
3. **Create a new case** — fill in the case details form
4. **Generate Document** — click the button and wait a few seconds
5. **View & Download** — the AI-generated legal document appears on screen

---

## How the AI Generation Works (For Curious Students)

```python
# In server-python/main.py

# 1. You send a description:
POST /generate
{ "description": "Rental agreement between John and ABC Properties..." }

# 2. GPT-2 model generates text from that description
# 3. Returns the generated legal document text
{ "result": "RENTAL AGREEMENT\n\nThis agreement is made between..." }
```

The model used is **GPT-2** — an open-source language model by OpenAI, loaded via HuggingFace Transformers. No API keys needed — it runs 100% locally on your machine!

---

## API Endpoints Reference

| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/auth/login` | Login a user |
| POST | `/api/auth/register` | Register a new user |
| GET | `/api/cases` | Get all cases |
| POST | `/api/cases` | Create a new case |
| POST | `/api/generate-doc` | Generate AI document for a case |
| GET | `/api/dashboard` | Get dashboard statistics |

---

## Common Issues & Fixes

**Problem:** `python main.py` fails with `ModuleNotFoundError`
**Fix:** Make sure your virtual environment is activated and run `pip install -r requirements.txt` again.

---

**Problem:** Express server fails to connect to MySQL
**Fix:** Make sure MySQL is running and your `.env` credentials are correct.

---

**Problem:** Frontend shows a blank page
**Fix:** Check that both the Express server (port 5000) and Python server (port 8000) are running.

---

**Problem:** GPT-2 model takes a long time to load
**Fix:** This is normal on the first run. The model (~500MB) is being downloaded. Be patient!

---

## About KKR GenAI Innovations

**KKR GenAI Innovations** is a global AI solutions provider specializing in Generative AI, Computer Vision, and Automation. We build, deploy, and train — empowering students, IT professionals, and businesses to harness the power of AI.

- **Website:** [kkrgenaiinnovations.com](https://kkrgenaiinnovations.com/)
- **GitHub:** [github.com/KKRGENAI](https://github.com/KKRGENAI)
- **Email:** info@kkrgenaiinnovations.com
- **WhatsApp:** +1 470-861-6312
- **Twitter/X:** [@kkr_genai_](https://x.com/kkr_genai_)
- **LinkedIn:** [KKR GenAI Innovations](https://www.linkedin.com/company/kkr-genai-innovations/about/)
- **Facebook:** [kkrgenaiinnovations](https://www.facebook.com/kkrgenaiinnovations)
- **Instagram:** [@kkrgenaiinnovations](https://www.instagram.com/kkrgenaiinnovations/)

---

## License

This project is shared for **educational purposes** by KKR GenAI Innovations.

---

*Built with love for students learning AI — by [KKR GenAI Innovations](https://kkrgenaiinnovations.com/)*

# 🚩 ज्ञानसरिता (Gnyansarita) - Maharashtra Board Marathi Learning Platform

🔗 **Live App URL**: [https://ais-pre-smg6b5reyopuat3kodojju-572381481977.asia-east1.run.app](https://ais-pre-smg6b5reyopuat3kodojju-572381481977.asia-east1.run.app)  
🛠️ **Development Preview**: [https://ais-dev-smg6b5reyopuat3kodojju-572381481977.asia-east1.run.app](https://ais-dev-smg6b5reyopuat3kodojju-572381481977.asia-east1.run.app)

---

**ज्ञानसरिता** is an interactive, full-stack web application designed for students from **Class 1 to Class 10 (इयत्ता १ ली ते १० वी)** studying the Maharashtra State Board (Balbharati & Kumarbharati) Marathi syllabus. 

The application combines playful visual learning for primary students (Class 1–8) with high-scoring academic utilities, audio recitations, grammar rule analyzers, writing skills guides, and an AI-powered Marathi Guru tutor for secondary students (Class 9–10).

---

## 🌟 Key Features

### 1. 🎨 बालविश्व (Kids Corner - Class 1 to 8)
- **मराठी मुळाक्षरे (Interactive Alphabet)**: Learn Swar (स्वर) and Vyanjan (व्यंजने) with picture cards, example sentences, and audio pronunciations.
- **बालगीते व गाणी (Rhymes & Voice Reader)**: Classic Balbharati poems (e.g., *नाच रे मोरा*, *झुक झुक अगिनगाडी*, *चॉकोलेटचा बंगला*) with built-in Marathi Speech Synthesis audio reader and English translations.
- **बालगोष्टी (Illustrated Storybook)**: Step-by-step moral stories (e.g., *ससा आणि कासव*, *चुलबुली लिला*, *प्रामाणिक लाकूडतोड्या*) with slide navigation and morals.
- **शब्द खेळ (Fun Quiz Game)**: Interactive word games to build Marathi vocabulary and earn XP rewards.

### 2. 📚 Literature & Audio Lessons (साहित्य व ध्वनी पाठ - Class 9 & 10)
- **Line-by-Line Recitation**: Audio recitation player for poems and prose across Class 9 and 10 Kumarbharati.
- **Author Profiles & Board Weightage**: Details on writers, poets, chapter themes, and board examination mark distributions.
- **Interactive Stanzas**: Click any line of text to hear Marathi speech synthesis recitation.

### 3. 🤖 AI Marathi Guru (A.I. मराठी शिक्षक)
- **Powered by Gemini API**: Ask any doubt regarding poems, grammar, essay writing, or Board exam patterns in natural Marathi or English.
- **Pre-set Learning Prompts**: Quick buttons for explanation of tough stanzas, grammar checks, and writing tips.

### 4. ✍️ Grammar Lab (व्याकरण व भाषाभ्यास)
- **Grammar Modules**: Interactive guides and practice quizzes for समासांचे प्रकार, प्रयोगांचे प्रकार, वृत्ते, वाक्प्रचार, म्हणी, and शुद्धलेखनाचे नियम.
- **Sentence Analyzer**: Type any sentence to get immediate grammatical analysis.

### 5. 📝 Writing Skills Guide (उपयोजित लेखन)
- Step-by-step formats, tips, and practice prompts for:
  - **पत्रलेखन** (Formal & Informal Letter Writing)
  - **गद्य आकलन** (Comprehension Passage)
  - **कथालेखन** (Story Writing)
  - **जाहिरात लेखन** (Advertisement Writing)
  - **बातमी लेखन** (Report Writing)
  - **निबंधलेखन** (Essay Writing)

### 6. 📖 Complete Chapter Index (इयत्ता १ ते १० वी अनुक्रमणिका)
- Comprehensive chapter index across Class 1 to Class 10 organized by parts (भाग १ ते ४).

### 7. 🏆 Gamification & Progress
- **Level & XP Tracking**: Earn XP points and coins for reading lessons and answering quiz questions correctly.
- **Daily Streaks**: Maintain learning streaks to stay motivated.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js (Node.js) with custom API routing
- **AI Integration**: `@google/genai` TypeScript SDK (Server-side proxy)
- **Audio & Speech**: Browser `window.speechSynthesis` API (`mr-IN` voice)
- **Icons**: Lucide React

---

## 🚀 How to Run the App Locally

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9+ included with Node) or **bun** / **yarn**

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/marathi-learning-app.git
cd marathi-learning-app
```

---

### Step 2: Install Dependencies

Run the following command in the project root directory:

```bash
npm install
```

---

### Step 3: Configure Environment Variables

1. Copy `.env.example` to create a `.env` file in the project root:

```bash
cp .env.example .env
```

2. Open `.env` and insert your Google Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note**: Get your free Gemini API key from [Google AI Studio](https://aistudio.google.com/).

---

### Step 4: Run the Development Server

Start the full-stack Express + Vite development server:

```bash
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

---

### Step 5: Build and Run in Production Mode

To test or host the compiled production version:

```bash
# 1. Build the frontend assets and server bundle
npm run build

# 2. Start the production Node server
npm start
```

The app will start on `http://localhost:3000`.

---

## 📂 Project Structure

```
├── .env.example              # Environment variables template
├── package.json              # Dependencies and scripts
├── server.ts                 # Express backend server with Gemini API routes
├── vite.config.ts            # Vite configuration
├── src/
│   ├── main.tsx              # React entry point
│   ├── App.tsx               # Main application component & tab state
│   ├── types.ts              # Global TypeScript types & interfaces
│   ├── components/
│   │   ├── Navbar.tsx            # Header navigation & grade switcher
│   │   ├── KidsCornerModule.tsx  # Class 1-8 Alphabet, Rhymes, Stories & Games
│   │   ├── ChapterIndexModule.tsx# Class 1-10 complete chapter index
│   │   ├── LiteratureModule.tsx  # Class 9-10 audio literature lessons
│   │   ├── GrammarModule.tsx     # Grammar rules & interactive quizzes
│   │   ├── WritingModule.tsx     # Writing skills formats & guides
│   │   ├── QuizModule.tsx        # Exam-style practice quizzes
│   │   ├── AiGuruModule.tsx      # Gemini AI Marathi Tutor Chat
│   │   └── ProgressDashboard.tsx # Student XP & streak dashboard
│   └── data/
│       ├── chapterIndexData.ts   # Chapter index dataset (Class 1 to 10)
│       └── kidsSyllabusData.ts   # Alphabet, Rhymes, and Storybook data
└── README.md
```

---

## 📜 License

This project is licensed under the MIT License. Feel free to use and adapt for educational purposes.

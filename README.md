# 🛡️ CyberShield - AI Phishing & Fraud Detector

A full-stack web application that helps users detect phishing and fraud content with AI-assisted analysis, while also providing task management capabilities in a single secure dashboard.

## 🎯 Features

- **🔐 Secure Authentication** - User registration and login with LocalStorage persistence
- **🤖 Phishing Detection** - Keyword-based phishing detection with risk scoring (0-100%)
- **📝 Task Manager** - Create, track, and manage personal tasks
- **🎨 Modern UI** - Cybersecurity-themed dashboard with Tailwind CSS
- **⚡ Fast & Responsive** - Built with React + Vite for optimal performance
- **🔌 RESTful API** - Clean backend API for future AI model integration

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **JavaScript ES6+** - Modern JavaScript

### Storage
- **LocalStorage** - Browser-based data persistence
- **JSON** - Data format

## 📋 Project Structure

```
cybershield/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx           # Login/Signup component
│   │   │   ├── Dashboard.jsx      # Main dashboard with tabs
│   │   │   ├── PhishingDetector.jsx # Detection interface
│   │   │   └── TaskManager.jsx    # Task CRUD operations
│   │   ├── App.jsx               # Main app component
│   │   ├── App.css               # Global styles
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Tailwind CSS
│   ├── index.html                # HTML entry point
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind configuration
│   └── package.json              # Frontend dependencies
├── server/
│   ├── index.js                  # Express server entry
│   └── utils/
│       └── phishingDetector.js    # Detection algorithm
├── package.json                  # Root dependencies
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd cybershield
```

2. **Install root dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
cd frontend
npm install
cd ..
```

4. **Set up environment variables** (optional)
```bash
cp .env.example .env
```

### Running the Application

#### Option 1: Run both frontend and backend simultaneously
```bash
npm run dev
```
This will start:
- Frontend on `http://localhost:5173`
- Backend on `http://localhost:3000`

#### Option 2: Run individually

**Frontend only:**
```bash
cd frontend
npm run dev
```

**Backend only:**
```bash
node server/index.js
```

## 📖 Usage

### 1. Authentication
- **Sign Up**: Create a new account with email and password
- **Login**: Enter your credentials to access the dashboard
- Sessions are stored in browser LocalStorage

### 2. Phishing Detector
- Switch to the "🤖 Phishing Detector" tab
- Paste suspicious text, email, or URL
- Click "Analyze Now"
- Get instant risk score and detected red flags

#### How Detection Works
- **Keywords Analysis**: Checks for common phishing keywords (login, verify, urgent, etc.)
- **URL Analysis**: Identifies suspicious URL patterns and shorteners
- **Urgency Detection**: Flags multiple urgency indicators
- **Grammatical Analysis**: Detects common phishing writing patterns
- **Risk Scoring**: 0-29% (Safe), 30-69% (Suspicious), 70-100% (Likely Phishing)

### 3. Task Manager
- Switch to the "📝 Task Manager" tab
- Create tasks by entering description and clicking "+ Add Task"
- Check off completed tasks
- Delete tasks with the ✕ button
- Tasks are saved per user in LocalStorage

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```
Response: `{ status: "ok", message: "..." }`

### Detect Phishing
```
POST /api/detect
Content-Type: application/json

{
  "text": "string to analyze",
  "userEmail": "user@example.com"
}
```
Response:
```json
{
  "score": 75,
  "verdict": "Likely Phishing",
  "reasons": ["verify", "urgent action", "click here"],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Get History (Coming Soon)
```
GET /api/history
```

## 🧠 Phishing Detection Algorithm

The detection system uses a keyword-weighted scoring approach:

- **High Risk Keywords** (20 pts): verify, password, urgent, bank, etc.
- **Medium Risk Keywords** (10 pts): claim, congratulations, prize, free, etc.
- **Suspicious Patterns** (15 pts): HTTP URLs, phone numbers
- **URL Shorteners** (10 pts): bit.ly, tinyurl, etc.
- **Urgency Multiplier** (+15 pts): Multiple urgency keywords
- **Email Verification** (+10 pts): Email with verify/confirm
- **Grammatical Errors** (+5 pts): Poor grammar patterns

**Score Interpretation:**
- 0-29%: Safe
- 30-69%: Suspicious
- 70-100%: Likely Phishing

## 🔐 Data Privacy

- **User credentials** are stored in LocalStorage (not recommended for production)
- **Tasks** are stored per user in LocalStorage
- **No data is sent to external servers** (except API calls)
- **Locally processed**: All detection happens on your backend

## 🚀 Future Enhancements

- [ ] **OpenAI Integration** - Use GPT-4 for advanced analysis
- [ ] **Machine Learning Model** - Train custom detection model
- [ ] **Database Integration** - MongoDB/PostgreSQL for persistent storage
- [ ] **User Dashboard Analytics** - Track detection history
- [ ] **Email Integration** - Direct email analysis
- [ ] **Browser Extension** - Real-time detection while browsing
- [ ] **Multi-language Support** - Support multiple languages
- [ ] **Advanced Reporting** - Generate security reports

## 📝 Development

### File Conventions
- Components are in `frontend/src/components/`
- Utilities are in `server/utils/`
- CSS is organized with Tailwind and custom classes

### Code Style
- Functional components with React Hooks
- ES6+ JavaScript syntax
- Clear naming conventions
- Comments on complex logic

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

## 📄 License

MIT License - feel free to use this project for learning and development

## 🆘 Troubleshooting

### CORS Error
**Issue**: Frontend can't connect to backend
**Solution**: Ensure backend is running on port 3000 and CORS is enabled

### Port Already in Use
**Solution**: 
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### LocalStorage Not Working
**Issue**: Sessions/tasks not persisting
**Solution**: Check if LocalStorage is enabled in browser settings

## 📞 Support

For issues, questions, or suggestions, please open an issue in the repository.

---

Built with 🛡️ for cybersecurity awareness

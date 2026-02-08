# 🚀 CyberShield - Quick Start Guide

Get CyberShield up and running in minutes!

## ⚡ 30-Second Setup

### Step 1: Install Dependencies
```bash
npm install && cd frontend && npm install && cd ..
```

### Step 2: Start the Application
```bash
npm run dev
```

That's it! Your application will open automatically:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

## 📋 What Happens Next

1. **Create Account**
   - Go to the signup page
   - Enter email and password
   - Click "Create Account"

2. **Login**
   - Use your credentials to login
   - You'll see the dashboard

3. **Test Phishing Detector**
   - Copy one of the test emails below
   - Paste into "🤖 Phishing Detector" tab
   - Click "Analyze Now"
   - See the risk score and detected keywords

4. **Try Task Manager**
   - Switch to "📝 Task Manager" tab
   - Add, complete, or delete tasks

## 🧪 Test Cases for Phishing Detector

### High Risk (Will score 70+)
```
URGENT: Click here to verify your PayPal account!

Your account has been locked due to unusual activity. 
Click here immediately to reset your password and confirm your identity.

Visit: http://verify-paypal.com/login
```

### Medium Risk (Will score 30-69)
```
Congratulations! You've won a free Amazon gift card!
Click here to claim your prize before it expires.
```

### Safe (Will score below 30)
```
Hi there,

I wanted to follow up on our meeting yesterday. 
Let me know your thoughts on the proposal.

Best regards,
John
```

## 🔧 Available Commands

```bash
# Start both frontend and backend
npm run dev

# Start only frontend
npm run dev:frontend

# Start only backend  
npm run dev:backend

# Build for production
npm run build

# Preview production build
npm run preview

# Start production server
npm start
```

## 🆘 Troubleshooting

### "Port already in use" error?
```bash
# macOS/Linux: Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Windows: Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Cannot connect to backend" error?
- Make sure backend is running: `npm run dev:backend`
- Check if port 3000 is accessible
- Verify CORS is enabled in `server/index.js`

### Tasks/Login not persisting?
- Clear browser LocalStorage (F12 > Application > Storage > Clear)
- Refresh the page
- Try again

### Dependencies not installing?
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules frontend/node_modules

# Reinstall
npm install && cd frontend && npm install && cd ..
```

## 📊 Project Structure Overview

```
cybershield/
├── frontend/          # React + Vite frontend
│   └── src/
│       ├── components/
│       │   ├── Auth.jsx
│       │   ├── Dashboard.jsx
│       │   ├── PhishingDetector.jsx
│       │   └── TaskManager.jsx
│       └── App.jsx
├── server/            # Express backend
│   ├── index.js
│   └── utils/
│       └── phishingDetector.js
└── README.md
```

## 🎯 Next Steps

After getting the app running:

1. **Explore the Code**
   - Check `frontend/src/components/` for UI components
   - Check `server/utils/phishingDetector.js` for detection logic

2. **Customize Detection**
   - Edit phishing keywords in `server/utils/phishingDetector.js`
   - Adjust risk scoring weights

3. **Deploy**
   - Deploy frontend to Vercel/Netlify
   - Deploy backend to Heroku/Railway/Render

4. **Enhance Features**
   - Add OpenAI integration
   - Switch to MongoDB
   - Add email authentication
   - Build browser extension

## 💡 Tips

- **Test Account**: Use any email like `test@test.com` with password `test123`
- **Local Storage**: All data is stored in your browser (check DevTools > Application)
- **Backend Logs**: Check console for detection API logs
- **Ctrl+Shift+I**: Open DevTools to see network requests

## 🎓 Learning Resources

- **React Hooks**: [react.dev](https://react.dev)
- **Express.js**: [expressjs.com](https://expressjs.com)
- **Tailwind CSS**: [tailwindcss.com](https://tailwindcss.com)
- **Vite**: [vitejs.dev](https://vitejs.dev)

## 🚀 Ready to Deploy?

See `README.md` for deployment instructions and future enhancement ideas!

---

Happy detecting! 🛡️

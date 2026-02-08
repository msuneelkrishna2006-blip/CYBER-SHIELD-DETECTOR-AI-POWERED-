# 🚀 Deployment & Architecture Guide

Complete guide for deploying CyberShield to production and understanding the architecture.

## 🏗️ Architecture Overview

### Frontend Architecture
```
┌─────────────────────────────────────────────┐
│           React Application (SPA)            │
├─────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌───────────┐ │
│  │   Auth   │  │Dashboard │  │Task Mgr   │ │
│  │Component │  │Component │  │Component  │ │
│  └──────────┘  └──────────┘  └───────────┘ │
│        │              │              │      │
│        └──────────────┼──────────────┘      │
│                       │                     │
│          PhishingDetector Component         │
│          (Makes API calls)                  │
├─────────────────────────────────────────────┤
│        Browser LocalStorage (Persistence)  │
└─────────────────────────────────────────────┘
```

### Backend Architecture
```
┌─────────────────────────────────────────────┐
│         Express.js Server (Port 3000)       │
├─────────────────────────────────────────────┤
│  ┌────────────────────────────────────────┐ │
│  │         CORS Middleware                │ │
│  │    (Allows frontend requests)          │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │      Route Handlers                    │ │
│  │  - POST /api/detect (Phishing)         │ │
│  │  - GET /api/health                     │ │
│  │  - GET /api/history (future)           │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │    Phishing Detector Engine            │ │
│  │  - Keyword Analysis                    │ │
│  │  - Pattern Matching                    │ │
│  │  - Risk Scoring                        │ │
│  └────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### Data Flow
```
User Input (Text/URL)
    ↓
React Component (PhishingDetector.jsx)
    ↓
Fetch API Call → POST /api/detect
    ↓
Express Server receives request
    ↓
Phishing Detector Algorithm
    ├─ Check keywords
    ├─ Check URL patterns
    ├─ Check urgency indicators
    ├─ Calculate risk score
    └─ Build reasons array
    ↓
JSON Response (score, verdict, reasons)
    ↓
Frontend updates UI with results
    ↓
User sees risk visualization
```

## 🌐 Deployment Strategies

### Option 1: Vercel + Railway (Recommended for Beginners)

#### Deploy Frontend (Vercel)
```bash
# 1. Push code to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# 2. Go to vercel.com and connect your GitHub repo
# 3. Select the "frontend" directory as the root
# 4. Set environment variable:
# VITE_API_URL = https://cybershield-api.railway.app
```

#### Deploy Backend (Railway)
```bash
# 1. Go to railway.app
# 2. Create new project
# 3. Connect GitHub repo
# 4. Add Node.js service
# 5. Set environment variables:
# PORT = 3000
# NODE_ENV = production

# 6. Deploy (Railway auto-deploys on push)
```

### Option 2: Heroku Deployment

```bash
# Install Heroku CLI
curl https://cli.heroku.com/install.sh | sh

# Login to Heroku
heroku login

# Create Heroku apps
heroku create cybershield-api
heroku create cybershield-frontend

# Deploy backend
git subtree push --prefix server heroku-backend main

# Deploy frontend
git subtree push --prefix frontend heroku-frontend main

# Set environment variables
heroku config:set PORT=3000 -a cybershield-api
heroku config:set VITE_API_URL=https://cybershield-api.herokuapp.com -a cybershield-frontend
```

### Option 3: Docker Deployment

#### Dockerfile for Backend
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --only=production

COPY server ./server

EXPOSE 3000

CMD ["node", "server/index.js"]
```

#### Dockerfile for Frontend
```dockerfile
FROM node:18-alpine as builder

WORKDIR /app

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend ./
ENV VITE_API_URL=http://localhost:3000
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Build & Deploy with Docker
```bash
# Build images
docker build -f Dockerfile.backend -t cybershield-api .
docker build -f Dockerfile.frontend -t cybershield-frontend .

# Run containers
docker run -p 3000:3000 cybershield-api
docker run -p 80:80 cybershield-frontend
```

## 📦 Production Checklist

Before deploying to production:

- [ ] **Security**
  - [ ] Replace LocalStorage with JWT tokens
  - [ ] Hash passwords with bcrypt
  - [ ] Add rate limiting to API
  - [ ] Enable HTTPS
  - [ ] Add input validation

- [ ] **Database**
  - [ ] Migrate from LocalStorage to MongoDB/PostgreSQL
  - [ ] Set up database backups
  - [ ] Create database indexes

- [ ] **Performance**
  - [ ] Enable gzip compression
  - [ ] Add caching headers
  - [ ] Minify and bundle frontend code
  - [ ] Add CDN for static assets

- [ ] **Monitoring**
  - [ ] Set up error logging (Sentry)
  - [ ] Add analytics (Google Analytics)
  - [ ] Monitor API performance
  - [ ] Set up alerts

- [ ] **Testing**
  - [ ] Write unit tests
  - [ ] Write integration tests
  - [ ] Load testing
  - [ ] Security testing

## 🔐 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=https://api.cybershield.com
VITE_APP_NAME=CyberShield
```

### Backend (.env)
```env
PORT=3000
NODE_ENV=production
API_TIMEOUT=30000
LOG_LEVEL=info

# Optional: AI Integration
OPENAI_API_KEY=sk-...
HUGGINGFACE_API_KEY=hf_...
```

## 🚀 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy CyberShield

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install && cd frontend && npm install && cd ..
      
      - name: Build frontend
        run: cd frontend && npm run build && cd ..
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 📊 Monitoring & Logging

### Application Monitoring
```javascript
// Add to server/index.js for production logging
const fs = require('fs');
const logStream = fs.createWriteStream('logs/app.log', { flags: 'a' });

app.use((req, res, next) => {
  const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.path}`;
  logStream.write(logEntry + '\n');
  next();
});
```

### Error Tracking (Sentry)
```javascript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});

app.use(Sentry.Handlers.errorHandler());
```

## 🔄 Database Migration Path

### From LocalStorage to MongoDB
```javascript
// Current: LocalStorage
localStorage.setItem('cybershield_users', JSON.stringify(users))

// Future: MongoDB
const user = await User.create({ email, password: hashedPassword })
```

## 📈 Scaling Considerations

1. **Horizontal Scaling**
   - Use load balancer (Nginx)
   - Deploy multiple backend instances
   - Use Redis for caching

2. **Vertical Scaling**
   - Increase server resources
   - Upgrade database tier
   - Optimize code performance

3. **Microservices** (Future)
   - Auth service
   - Detection service
   - Task service
   - Analytics service

## 🛡️ Security Hardening

### HTTPS/TLS
```nginx
server {
    listen 443 ssl http2;
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
}
```

### Rate Limiting
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### Input Validation
```javascript
import { body, validationResult } from 'express-validator';

app.post('/api/detect', [
  body('text').trim().isLength({ min: 1, max: 5000 }),
  body('userEmail').isEmail()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});
```

## 📞 Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Railway Docs**: https://railway.app/docs
- **Express.js**: https://expressjs.com/en/advanced/best-practice-security.html
- **React Security**: https://react.dev/reference/rules-of-rules-of-react

## ✅ Deployment Checklist

- [ ] Code is committed and pushed to main branch
- [ ] All environment variables are configured
- [ ] Database is set up (if needed)
- [ ] SSL/TLS certificate is valid
- [ ] Monitoring and logging are enabled
- [ ] Backups are configured
- [ ] Team members have access
- [ ] Documentation is up-to-date
- [ ] Testing is complete
- [ ] Launch date is set

---

Ready to go live! 🚀

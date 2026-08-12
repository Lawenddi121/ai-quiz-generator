# 📚 AI Quiz Generator - Complete Repository

Welcome to the AI Quiz Generator! This is your one-stop repository for creating AI-powered quizzes.

## 🎯 What Is This?

A complete web application that:
1. 📁 Accepts JSON file uploads with educational content
2. 🤖 Uses Groq AI to generate multiple-choice questions
3. 📥 Creates downloadable JSON quiz files for Yad's quiz app

## ⚡ Quick Start (30 Seconds)

```bash
npm install
npm start
# Open http://localhost:3000
```

## 📂 Repository Contents

### 🎮 Core Application Files
- **index.html** - Modern frontend UI (HTML + CSS + JavaScript)
- **server.js** - Express.js backend with Groq AI integration
- **package.json** - Node.js dependencies configuration
- **example.json** - Sample content file for testing

### 📖 Documentation (9 Files)

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **START_HERE.md** | Getting started guide | 2 min |
| **QUICK_START.md** | Fast 2-minute setup | 2 min |
| **INSTALLATION_GUIDE.md** | Complete installation | 5 min |
| **SETUP_GUIDE.md** | Detailed configuration | 5 min |
| **CUSTOM_USAGE.md** | How to create quizzes | 10 min |
| **TEST_INSTRUCTIONS.md** | Testing procedures | 10 min |
| **PROJECT_SUMMARY.md** | Technical overview | 5 min |
| **README.md** | Full documentation | 10 min |
| **INDEX.md** | This file | 2 min |

### 🔧 Utilities
- **troubleshoot.js** - System diagnostics and validation
- **.gitignore** - Git configuration file

## 📖 Documentation Map

```
START HERE:
├─→ START_HERE.md (2 min)
│   Quick orientation and overview
│
├─→ INSTALLATION_GUIDE.md (5 min)
│   Step-by-step installation
│
├─→ QUICK_START.md (2 min)
│   Fast setup and first test
│
THEN CHOOSE:
├─→ CUSTOM_USAGE.md (10 min)
│   Learn to create quiz content
│
├─→ SETUP_GUIDE.md (5 min)
│   Configuration and API details
│
├─→ TEST_INSTRUCTIONS.md (10 min)
│   Test your installation
│
REFERENCE:
├─→ README.md (10 min)
│   Complete documentation
│
└─→ PROJECT_SUMMARY.md (5 min)
    Technical architecture
```

## 🎯 Which Document Should I Read?

### I want to get started RIGHT NOW
→ Read: **START_HERE.md** (2 min)

### I want step-by-step installation
→ Read: **INSTALLATION_GUIDE.md** (5 min)

### I want to use it in 2 minutes
→ Read: **QUICK_START.md** (2 min)

### I want to create my own quizzes
→ Read: **CUSTOM_USAGE.md** (10 min)

### I want to understand the setup
→ Read: **SETUP_GUIDE.md** (5 min)

### I want to test everything
→ Read: **TEST_INSTRUCTIONS.md** (10 min)

### I want the complete guide
→ Read: **README.md** (10 min)

### I want to understand architecture
→ Read: **PROJECT_SUMMARY.md** (5 min)

## 🚀 Installation (Copy & Paste)

```bash
# Step 1: Install dependencies
npm install

# Step 2: Start the server
npm start

# Step 3: Open browser
# Visit: http://localhost:3000
```

That's it! You're ready to generate quizzes.

## ✨ Key Features

✅ **Modern UI**
- Gradient design
- Responsive layout
- Drag & drop upload
- Real-time validation

✅ **AI-Powered**
- Groq mixtral-8x7b model
- Intelligent question generation
- Customizable difficulty

✅ **Flexible**
- 1-50 questions per request
- Any JSON content
- Fast processing (2-30 sec)

✅ **Production Ready**
- Error handling
- Input validation
- Comprehensive testing

## 🏗️ Architecture

```
┌─────────────────┐
│  Your Browser   │
│  index.html     │
└────────┬────────┘
         │
         │ Upload JSON + Click Generate
         │
┌────────▼────────┐
│ Express Server  │
│  server.js      │
└────────┬────────┘
         │
         │ Send to AI
         │
┌────────▼────────┐
│   Groq API      │
│  mixtral-8x7b   │
└────────┬────────┘
         │
         │ Generated Questions
         │
┌────────▼────────┐
│  JSON Download  │
│  quiz_*.json    │
└─────────────────┘
```

## 📊 API Reference

### Generate Quiz
```
POST /api/generate-quiz

Request:
{
  "content": { "title": "...", "content": "..." },
  "questionCount": 5
}

Response:
{
  "success": true,
  "quiz": { "questions": [...] }
}
```

### Health Check
```
GET /api/health

Response:
{ "status": "Server is running" }
```

## 💻 System Requirements

- **Node.js** 14+
- **npm** 6+
- **Modern browser** (Chrome, Firefox, Safari, Edge)
- **Internet connection** (for Groq API)

## 📁 Complete File Structure

```
quiz-builder/
│
├── 🎮 Application Files
│   ├── index.html              (500+ lines) Frontend UI
│   ├── server.js               (150+ lines) Backend API
│   ├── package.json            Dependencies
│   └── example.json            Test content
│
├── 📖 Documentation
│   ├── INDEX.md                Repository index (this file)
│   ├── START_HERE.md           Quick start
│   ├── INSTALLATION_GUIDE.md   Complete setup
│   ├── QUICK_START.md          2-minute guide
│   ├── SETUP_GUIDE.md          Configuration
│   ├── CUSTOM_USAGE.md         Content creation
│   ├── TEST_INSTRUCTIONS.md    Testing guide
│   ├── PROJECT_SUMMARY.md      Technical overview
│   └── README.md               Full documentation
│
├── 🔧 Utilities
│   ├── troubleshoot.js         System checker
│   └── .gitignore              Git config
│
└── 📁 Directories
    └── DOCS/                   Additional docs
```

## 🎓 Getting Started Paths

### Path 1: Quick Test (5 minutes)
1. Extract files to quiz-builder folder ✓
2. Open terminal in that folder
3. `npm install` (2 min)
4. `npm start` (30 sec)
5. Open http://localhost:3000
6. Upload example.json
7. Generate 5 questions
8. Download and review ✓

### Path 2: Full Setup (15 minutes)
1. Read START_HERE.md (2 min)
2. Read INSTALLATION_GUIDE.md (5 min)
3. Run npm install (2 min)
4. Run npm start (30 sec)
5. Test with example.json (3 min)
6. Read CUSTOM_USAGE.md (3 min)
7. Ready to create quizzes ✓

### Path 3: Complete Learning (30 minutes)
1. Read START_HERE.md
2. Read INSTALLATION_GUIDE.md
3. Run npm install & npm start
4. Run node troubleshoot.js
5. Follow TEST_INSTRUCTIONS.md
6. Read CUSTOM_USAGE.md
7. Read SETUP_GUIDE.md
8. Review PROJECT_SUMMARY.md
9. Ready for production ✓

## ✅ Verification Checklist

- [ ] Node.js 14+ installed
- [ ] npm installed
- [ ] Repository extracted
- [ ] `npm install` completed
- [ ] `npm start` runs without errors
- [ ] http://localhost:3000 loads
- [ ] example.json uploads
- [ ] Quiz generates successfully
- [ ] JSON downloads automatically
- [ ] Downloaded file is valid JSON

## 🔧 Troubleshooting Quick Links

| Problem | Solution |
|---------|----------|
| npm not found | Install Node.js from https://nodejs.org |
| Module not found | Run `npm install` |
| Port in use | Use `PORT=3001 npm start` |
| Invalid JSON error | Validate at https://jsonlint.com |
| No download | Check browser console (F12) |
| Server won't start | Check Node.js version |

Or run: `node troubleshoot.js`

## 🎯 Common Tasks

### Test Installation
```bash
npm start
# Upload example.json
# Generate 5 questions
# Check Downloads folder
```

### Create Your Quiz
1. Create `my-quiz.json`
2. Add content
3. Upload to app
4. Generate questions
5. Download JSON

### Deploy to Production
1. See README.md deployment section
2. Set up environment variables
3. Configure HTTPS
4. Test thoroughly

## 📞 Help & Support

### Quick Issues
```bash
node troubleshoot.js
```

### Setup Help
See: **INSTALLATION_GUIDE.md**

### Create Quizzes
See: **CUSTOM_USAGE.md**

### Testing
See: **TEST_INSTRUCTIONS.md**

### Full Reference
See: **README.md**

## 🎉 Ready to Start?

1. **Install:** `npm install`
2. **Start:** `npm start`
3. **Visit:** http://localhost:3000
4. **Test:** Upload example.json
5. **Generate:** Create 5 questions
6. **Done!** ✅

## 📋 File Descriptions

| File | Size | Purpose |
|------|------|---------|
| index.html | 30 KB | Frontend UI |
| server.js | 6 KB | Backend API |
| package.json | 0.5 KB | Dependencies |
| example.json | 1 KB | Test content |
| Documentation | 2000+ lines | Guides & reference |
| troubleshoot.js | 8 KB | Diagnostics |

## 🏆 Project Status

**Version:** 1.0.0  
**Status:** ✅ Production Ready  
**Last Updated:** 2024  
**License:** MIT  

## 🚀 Quick Links

| Resource | Link |
|----------|------|
| Groq API | https://console.groq.com |
| Node.js | https://nodejs.org |
| Express.js | https://expressjs.com |
| JSON Validator | https://jsonlint.com |

## 📝 First Steps

1. Read this file (you're doing it!) ✓
2. Read **START_HERE.md** (2 min)
3. Run **npm install** (2 min)
4. Run **npm start** (instant)
5. Open **http://localhost:3000**
6. Upload **example.json**
7. Generate **5 questions**
8. **Done!** ✓

## 🎯 Next Steps After Setup

- [ ] Test with example.json
- [ ] Read CUSTOM_USAGE.md
- [ ] Create your first quiz
- [ ] Generate questions
- [ ] Use with Yad's quiz app
- [ ] Explore customization
- [ ] Consider deployment

---

## Summary

You have a **complete, production-ready** AI quiz generator that:
- ✅ Generates quizzes from JSON content
- ✅ Uses advanced AI (Groq mixtral-8x7b)
- ✅ Has modern, responsive UI
- ✅ Includes comprehensive documentation
- ✅ Is ready to deploy
- ✅ Works with Yad's quiz app

**Everything you need is in this folder.**

---

**Get Started Now:**
```bash
npm install && npm start
```

Then open: **http://localhost:3000**

**Happy Quiz Generating!** 🎉

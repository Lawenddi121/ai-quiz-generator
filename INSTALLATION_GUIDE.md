# Installation & Getting Started Guide

## 📋 Prerequisites

Before you begin, make sure you have:

- ✅ Node.js 14 or higher
- ✅ npm (comes with Node.js)
- ✅ A modern web browser
- ✅ Internet connection (for Groq API)

### Check Your System

```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

Both should show version numbers.

## 🚀 Installation Steps

### Step 1: Navigate to Project Folder

```bash
cd quiz-builder
```

### Step 2: Install Dependencies

```bash
npm install
```

This will download and install:
- **express** - Web server framework
- **groq-sdk** - AI API client

**Expected output:**
```
added X packages
```

### Step 3: Start the Server

```bash
npm start
```

**Expected output:**
```
🚀 Quiz Builder server running on http://localhost:3000
📚 Open http://localhost:3000 in your browser
```

### Step 4: Open in Browser

Visit: **http://localhost:3000**

You should see the AI Quiz Generator interface with:
- 📁 File upload area
- 📝 Question count input field
- 🎨 Modern purple gradient design
- 🔘 Generate and Clear buttons

## ✅ Verify Installation

### Quick Test

```bash
npm start
```

Then:
1. Open http://localhost:3000
2. Upload `example.json`
3. Set questions to 5
4. Click "Generate Quiz"
5. Wait 2-5 seconds
6. JSON file downloads

**If this works, you're all set!** ✅

### Diagnostic Tool

Run the system checker:

```bash
node troubleshoot.js
```

This checks:
- Node.js version ✓
- Dependencies installed ✓
- Files present ✓
- Configuration ✓
- Port availability ✓

## 🎯 First Usage

### Test with Example

1. **Included file:** `example.json`
2. **Upload:** Click upload area or drag file
3. **Questions:** Set to 5 (default)
4. **Generate:** Click button
5. **Download:** File saves automatically

### Using Generated Quiz

The downloaded JSON file is ready to use with:
- Yad's quiz app
- Other quiz platforms
- Learning management systems

## 📁 File Organization

```
quiz-builder/
├── index.html              ← Frontend interface
├── server.js               ← Backend API
├── package.json            ← Dependencies
├── example.json            ← Test file
│
├── README.md               ← Full documentation
├── START_HERE.md           ← Quick start
├── QUICK_START.md          ← 2-minute guide
├── SETUP_GUIDE.md          ← Setup details
├── CUSTOM_USAGE.md         ← Create quizzes
├── TEST_INSTRUCTIONS.md    ← Testing guide
│
├── troubleshoot.js         ← Diagnostics
└── .gitignore             ← Git configuration
```

## 🔧 Troubleshooting

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: "Module not found: groq-sdk"
**Solution:** Run `npm install groq-sdk`

### Issue: "Port 3000 is already in use"
**Solution:** Use a different port
```bash
PORT=3001 npm start
```

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install`

### Issue: Browser shows blank page
**Solution:**
1. Check URL: http://localhost:3000
2. Check server is running
3. Clear browser cache (Ctrl+Shift+Delete)
4. Restart server

### Issue: File upload fails
**Solution:**
1. Ensure file is `.json` format
2. Validate JSON: https://jsonlint.com/
3. Check file size is reasonable

### Issue: No quiz download
**Solution:**
1. Check browser console (F12)
2. Try different browser
3. Check Downloads folder
4. Restart server

## 💡 Development Mode

For development with auto-reload:

```bash
npm install nodemon
npm run dev
```

Server will auto-restart when files change.

## 🔑 API Key

Your Groq API key is configured in `server.js`

**For production:**
1. Create `.env` file
2. Add: `GROQ_API_KEY=your_key`
3. Update `server.js` to use environment variable

## ⚙️ Configuration

### Change Port

```bash
PORT=3001 npm start
```

### Change AI Model

Edit `server.js`, line ~60:
```javascript
model: 'mixtral-8x7b-32768'  // Change this
```

Available Groq models:
- `mixtral-8x7b-32768` (recommended)
- `llama2-70b-4096`
- `gemma-7b-it`

## 🧪 Quick Tests

### Test 1: Health Check
```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{"status": "Server is running"}
```

### Test 2: Generate Quiz
```bash
curl -X POST http://localhost:3000/api/generate-quiz \
  -H "Content-Type: application/json" \
  -d '{
    "content": {"text": "Earth orbits the Sun"},
    "questionCount": 3
  }'
```

## 📚 Next Steps

### Step 1: Test (5 min)
- Run server
- Upload example.json
- Generate 5 questions
- Download and review

### Step 2: Learn (10 min)
- Read QUICK_START.md
- Read CUSTOM_USAGE.md
- Understand the format

### Step 3: Create (15 min)
- Create your own JSON file
- Test with 3 questions
- Review generated quiz

### Step 4: Deploy (optional)
- See deployment guides in README.md
- Set up environment variables
- Deploy to hosting service

## 🎓 Documentation

| Document | Time | Purpose |
|----------|------|---------|
| START_HERE.md | 2 min | Quick orientation |
| QUICK_START.md | 2 min | Fast setup |
| SETUP_GUIDE.md | 5 min | Detailed instructions |
| CUSTOM_USAGE.md | 10 min | Content creation |
| TEST_INSTRUCTIONS.md | 15 min | Testing procedures |
| README.md | 10 min | Complete reference |

## ✨ Features Overview

**Frontend:**
- Modern, responsive design
- Drag & drop file upload
- Real-time validation
- Loading spinner
- Error messages
- Success confirmation
- Auto-download

**Backend:**
- Express.js server
- Groq AI integration
- JSON validation
- Error handling
- Health check endpoint

**AI:**
- Mixtral 8x7B model
- Question generation
- Multiple choice format
- Answer validation

## 🏆 Success Criteria

You'll know everything is working when:

✅ Server starts without errors  
✅ Browser opens at http://localhost:3000  
✅ UI loads with all elements visible  
✅ File upload accepts JSON files  
✅ Quiz generates in 2-10 seconds  
✅ JSON downloads automatically  
✅ Downloaded file is valid JSON  
✅ Questions have 4 options each  

## 🎉 Ready to Go!

Once everything is installed and verified:

```bash
npm start
```

Then visit: **http://localhost:3000**

Start generating quizzes! 🚀

---

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Won't start | Check Node.js version |
| Port in use | Use PORT=3001 npm start |
| Missing module | Run npm install |
| Bad JSON | Check with jsonlint.com |
| No download | Check browser console |

## 🔗 Useful Links

- Node.js: https://nodejs.org/
- npm Docs: https://docs.npmjs.com/
- Groq API: https://console.groq.com/
- JSON Validator: https://jsonlint.com/
- Express.js: https://expressjs.com/

---

**Version:** 1.0.0  
**Status:** ✅ Ready to Use  
**Last Updated:** 2024

**Start now:** `npm install && npm start` 🚀

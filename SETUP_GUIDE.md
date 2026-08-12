# Setup Guide

## Prerequisites

- Node.js 14+
- npm
- Internet connection
- Modern web browser

## Installation Steps

### 1. Check Node.js Installation
```bash
node --version
npm --version
```

Should show version numbers (14+)

### 2. Install Dependencies
```bash
npm install
```

This installs:
- `express` - Web server
- `groq-sdk` - AI API client

### 3. Start Server
```bash
npm start
```

Expected output:
```
🚀 Quiz Builder server running on http://localhost:3000
📚 Open http://localhost:3000 in your browser
```

### 4. Open Browser
Visit: **http://localhost:3000**

## Verify Installation

Run diagnostic tool:
```bash
node troubleshoot.js
```

## Configuration

### API Key
The Groq API key is pre-configured in `server.js`

For production, create `.env` file:
```
GROQ_API_KEY=your_key_here
```

### Port
Default port: 3000

Change port:
```bash
PORT=3001 npm start
```

### AI Model
Current model: `mixtral-8x7b-32768`

Edit in `server.js` to change

## File Structure

```
quiz-builder/
├── index.html              Frontend UI
├── server.js               Backend API
├── package.json            Dependencies
├── example.json            Sample content
├── troubleshoot.js         Diagnostics
│
├── README.md               Full docs
├── QUICK_START.md          Quick guide
├── SETUP_GUIDE.md          This file
├── CUSTOM_USAGE.md         Content creation
└── TEST_INSTRUCTIONS.md    Testing
```

## Testing

### Health Check
```bash
curl http://localhost:3000/api/health
```

Should return:
```json
{"status": "Server is running"}
```

### Generate Quiz
```bash
curl -X POST http://localhost:3000/api/generate-quiz \
  -H "Content-Type: application/json" \
  -d '{
    "content": {"text": "Earth orbits the Sun"},
    "questionCount": 3
  }'
```

## Troubleshooting

### Port 3000 already in use
```bash
PORT=3001 npm start
```

### Module not found: groq-sdk
```bash
npm install groq-sdk
```

### Module not found: express
```bash
npm install express
```

### Cannot find index.html
Ensure you're in the quiz-builder directory

### API returns error
- Check internet connection
- Verify Groq API key is valid
- Check server logs for errors

## Development Mode

With auto-reload:
```bash
npm run dev
```

(Requires nodemon: `npm install nodemon`)

## Performance

Expected times:
- 1-5 questions: 2-5 seconds
- 6-10 questions: 4-8 seconds
- 11-20 questions: 8-15 seconds
- 21-50 questions: 15-30 seconds

## Security Notes

Current setup:
- API key hardcoded in server.js

For production:
- Move to environment variables
- Add authentication
- Enable HTTPS
- Add rate limiting

## API Reference

### POST /api/generate-quiz

**Request:**
```json
{
  "content": { /* any JSON */ },
  "questionCount": 5
}
```

**Response:**
```json
{
  "success": true,
  "quiz": {
    "title": "Generated Quiz",
    "questions": [...]
  }
}
```

### GET /api/health

**Response:**
```json
{"status": "Server is running"}
```

## Next Steps

1. Test with `example.json`
2. Create custom JSON files
3. Generate quizzes
4. Review `CUSTOM_USAGE.md` for content tips

---

**Ready to start?** Run `npm start`

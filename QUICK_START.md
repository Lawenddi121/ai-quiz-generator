# Quick Start Guide (2 Minutes) ⚡

## Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start server
npm start

# 3. Open browser
# http://localhost:3000
```

## Usage

1. **Upload** `example.json` (included)
2. **Set questions** to 5 (default)
3. **Click** "Generate Quiz"
4. **Download** starts automatically

## Generated File Format

```json
{
  "title": "Generated Quiz",
  "questions": [
    {
      "id": 1,
      "question": "What is the largest planet?",
      "options": ["Earth", "Jupiter", "Saturn", "Mars"],
      "correct_answer": 1
    }
  ]
}
```

## Create Your Own JSON

```json
{
  "title": "Your Topic",
  "content": "Your educational content goes here..."
}
```

Then upload and generate questions!

## Common Issues

| Issue | Fix |
|-------|-----|
| "Module not found" | `npm install groq-sdk` |
| Port already in use | `PORT=3001 npm start` |
| Invalid JSON file | Use https://jsonlint.com/ |
| No download | Check browser console |

## Key Features

✨ **Upload JSON files** with your educational content  
🤖 **AI-powered** question generation using Groq  
📝 **Customizable** question count (1-50)  
📥 **Auto-download** generated quiz as JSON  
🎨 **Modern UI** with drag & drop support  
⚡ **Fast** processing  

## API Endpoint

```
POST http://localhost:3000/api/generate-quiz

Request:
{
  "content": { /* your JSON data */ },
  "questionCount": 5
}

Response:
{
  "success": true,
  "quiz": { /* questions array */ }
}
```

## Next Steps

1. ✅ Run `npm start`
2. ✅ Open http://localhost:3000
3. ✅ Upload `example.json`
4. ✅ Generate 5 questions
5. ✅ Download and check the quiz
6. ✅ Create your own JSON file
7. ✅ Generate custom quizzes

## Need Help?

- **Setup issues**: See `SETUP_GUIDE.md`
- **Creating content**: See `CUSTOM_USAGE.md`
- **Testing**: See `TEST_INSTRUCTIONS.md`
- **Full documentation**: See `README.md`

---

**That's it! Your AI Quiz Generator is ready.** 🚀

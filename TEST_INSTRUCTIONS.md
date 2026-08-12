# Testing Instructions

## Pre-Test Checklist

- [ ] Node.js installed (v14+)
- [ ] npm installed
- [ ] Dependencies installed (`npm install`)
- [ ] Server can start (`npm start`)
- [ ] Browser can access http://localhost:3000

## Basic Tests

### Test 1: Server Startup
```bash
npm start
```

**Expected Output:**
```
🚀 Quiz Builder server running on http://localhost:3000
📚 Open http://localhost:3000 in your browser
```

**Result:** ✅ Pass / ❌ Fail

### Test 2: Frontend Loads
1. Open http://localhost:3000 in browser
2. You should see:
   - Title: "📚 AI Quiz Generator"
   - File upload area
   - Number input (1-50)
   - Generate and Clear buttons

**Result:** ✅ Pass / ❌ Fail

### Test 3: File Upload
1. Click upload area
2. Select `example.json`
3. You should see: "✓ example.json"

**Result:** ✅ Pass / ❌ Fail

### Test 4: Generate Quiz
1. Upload `example.json`
2. Set questions to 5
3. Click "Generate Quiz"
4. Wait for completion (2-5 seconds)
5. See success message

**Result:** ✅ Pass / ❌ Fail

### Test 5: Download File
1. After generation, JSON file downloads
2. Filename: `quiz_[timestamp].json`
3. Check Downloads folder

**Result:** ✅ Pass / ❌ Fail

### Test 6: JSON Structure
1. Open downloaded file
2. Should contain:
   - `title`: "Generated Quiz"
   - `questions`: array with 5 items
   - Each question has: id, question, options (4 items), correct_answer (0-3)

**Result:** ✅ Pass / ❌ Fail

## Advanced Tests

### Test 7: Different Question Counts
- Try 1 question: ✅/❌
- Try 10 questions: ✅/❌
- Try 50 questions: ✅/❌

### Test 8: Error Handling
- Upload invalid JSON: Should show error
- Don't select file, click generate: Should show error
- Set 0 questions: Should prevent submission

**Result:** ✅ Pass / ❌ Fail

### Test 9: Drag & Drop
1. Drag `example.json` to upload area
2. File should be selected

**Result:** ✅ Pass / ❌ Fail

### Test 10: API Health Check
```bash
curl http://localhost:3000/api/health
```

**Expected Response:**
```json
{"status":"Server is running"}
```

**Result:** ✅ Pass / ❌ Fail

## Performance Tests

### Test 11: Response Time
| Request | Expected Time |
|---------|---------------|
| 5 questions | 2-5 sec |
| 10 questions | 4-8 sec |
| 20 questions | 8-15 sec |

**Result:** ✅ Pass / ❌ Fail

## Test Summary

| Test | Result | Notes |
|------|--------|-------|
| 1. Server Startup | ✅/❌ | |
| 2. Frontend Loads | ✅/❌ | |
| 3. File Upload | ✅/❌ | |
| 4. Generate Quiz | ✅/❌ | |
| 5. Download File | ✅/❌ | |
| 6. JSON Structure | ✅/❌ | |
| 7. Question Counts | ✅/❌ | |
| 8. Error Handling | ✅/❌ | |
| 9. Drag & Drop | ✅/❌ | |
| 10. API Health | ✅/❌ | |
| 11. Performance | ✅/❌ | |

## Troubleshooting Failed Tests

### Server won't start
- Check port 3000 is free
- Run `PORT=3001 npm start`
- Check Node.js version: `node --version`

### Frontend doesn't load
- Check URL: http://localhost:3000
- Check browser console for errors
- Restart server

### File upload fails
- Ensure file is .json
- Validate JSON: https://jsonlint.com/
- Check file size

### No download
- Check browser console (F12)
- Try different browser
- Check Downloads folder

### API errors
- Check internet connection
- Verify Groq API key
- Check server logs

## Diagnostic Tool

```bash
node troubleshoot.js
```

Checks:
- Node.js version
- Dependencies installed
- Port availability
- Configuration files

---

**All tests passing?** Your setup is complete! ✅

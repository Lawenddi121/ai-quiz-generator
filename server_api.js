const express = require('express');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname)));

// Groq API Key
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Function to call Groq API directly
async function callGroqAPI(prompt, questionCount) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            model: 'mixtral-8x7b-32768',
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: 2048,
            temperature: 0.7
        });

        const options = {
            hostname: 'api.groq.com',
            port: 443,
            path: '/openai/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length,
                'Authorization': `Bearer ${GROQ_API_KEY}`
            }
        };

        const req = https.request(options, (res) => {
            let body = '';

            res.on('data', (chunk) => {
                body += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(body);
                    if (response.error) {
                        reject(new Error(response.error.message || 'Groq API error'));
                    } else {
                        resolve(response);
                    }
                } catch (err) {
                    reject(new Error('Failed to parse Groq response'));
                }
            });
        });

        req.on('error', (err) => {
            reject(err);
        });

        req.write(data);
        req.end();
    });
}

// API endpoint to generate quiz from story
app.post('/api/generate-quiz', async (req, res) => {
    try {
        const { story, questionCount } = req.body;

        // Validation
        if (!story || story.trim().length === 0) {
            return res.status(400).json({ error: 'Please provide a story' });
        }

        if (story.trim().length < 50) {
            return res.status(400).json({ error: 'Story must be at least 50 characters' });
        }

        if (!questionCount || questionCount < 1 || questionCount > 50) {
            return res.status(400).json({ error: 'Questions must be 1-50' });
        }

        console.log(`📚 Generating ${questionCount} questions from story (${story.length} chars)...`);

        // Create prompt
        const prompt = `You are a quiz generator. From this story, create ${questionCount} multiple-choice questions.

STORY: ${story}

Return ONLY this JSON format:
{
  "title": "Generated Quiz",
  "questions": [
    {"id": 1, "question": "?", "options": ["A", "B", "C", "D"], "correct_answer": 0}
  ]
}

Rules:
- Exactly ${questionCount} questions
- 4 options each
- correct_answer: 0-3
- JSON ONLY`;

        console.log('🤖 Calling Groq API...');

        // Call Groq API
        const response = await callGroqAPI(prompt, questionCount);

        console.log('✅ Got response from Groq');

        // Extract text from response
        let responseText = '';
        if (response.choices && response.choices.length > 0 && response.choices[0].message) {
            responseText = response.choices[0].message.content || '';
        }

        if (!responseText) {
            throw new Error('Empty response from Groq');
        }

        // Clean JSON
        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        // Parse JSON
        let quiz;
        try {
            quiz = JSON.parse(responseText);
        } catch (err) {
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                quiz = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Could not extract JSON from response');
            }
        }

        // Validate
        if (!quiz.questions || !Array.isArray(quiz.questions)) {
            throw new Error('Invalid quiz structure');
        }

        // Ensure correct count
        quiz.questions = quiz.questions.slice(0, questionCount);

        // Validate questions
        quiz.questions = quiz.questions.map((q, i) => ({
            id: i + 1,
            question: q.question || `Question ${i + 1}`,
            options: (Array.isArray(q.options) && q.options.length === 4) 
                ? q.options 
                : ['A', 'B', 'C', 'D'],
            correct_answer: (typeof q.correct_answer === 'number' && q.correct_answer >= 0 && q.correct_answer <= 3)
                ? q.correct_answer
                : 0
        }));

        console.log(`✅ Generated ${quiz.questions.length} questions successfully\n`);

        res.json({ 
            success: true,
            quiz: quiz
        });

    } catch (error) {
        console.error('❌ Error:', error.message);
        res.status(500).json({ 
            error: `Error: ${error.message}` 
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'Server running ✅',
        api: 'Groq (Direct HTTP)'
    });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════╗
║     🚀 AI QUIZ GENERATOR STARTED 🚀          ║
╚══════════════════════════════════════════════╝

📱 Open: http://localhost:${PORT}
🤖 AI: Groq mixtral-8x7b-32768
✅ Status: Ready

Step 1: Paste your story
Step 2: Set questions (1-50)
Step 3: Click "Generate Quiz"
Step 4: Download JSON

════════════════════════════════════════════════
    `);
});

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname)));

// Initialize Groq - with proper error handling
let groq = null;

async function initializeGroq() {
    try {
        const GroqModule = require('groq-sdk');
        const GroqClass = GroqModule.default || GroqModule;
        
        groq = new GroqClass({
            apiKey: process.env.GROQ_API_KEY
        });
        
        console.log('✅ Groq SDK initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ Failed to initialize Groq:', error.message);
        console.log('⚠️  Run: npm install groq-sdk');
        return false;
    }
}

// API endpoint to generate quiz matching multi-language format (English, Kurdish Sorani, Arabic)
app.post('/api/generate-quiz', async (req, res) => {
    try {
        const { story, questionCount } = req.body;

        if (!groq) {
            return res.status(500).json({ 
                error: 'Groq SDK not initialized. Please run: npm install groq-sdk && npm start' 
            });
        }

        if (!story || story.trim().length === 0) {
            return res.status(400).json({ error: 'Please provide a story' });
        }

        if (story.trim().length < 50) {
            return res.status(400).json({ error: 'Story must be at least 50 characters' });
        }

        if (!questionCount || questionCount < 1 || questionCount > 50) {
            return res.status(400).json({ error: 'Questions must be 1-50' });
        }

        console.log(`📚 Generating ${questionCount} multi-language questions (English, Kurdish, Arabic)...`);

        // Prompt structured to generate multi-language pipe-delimited strings for e (English), k (Kurdish Sorani), and a (Arabic)
        const prompt = `You are an expert multi-language quiz generator. From this content, create exactly ${questionCount} multiple-choice questions.

CONTENT: ${story}

Return ONLY a valid JSON object matching this exact format, with no markdown code blocks or text outside JSON:
{
  "title": "AI Generated Quiz",
  "language": "en",
  "chapters": {
    "1": [
      {
        "q": "Question text in English ending with a question mark?",
        "v": "B1",
        "e": "Correct English Option|Distractor 1|Distractor 2|Distractor 3|Distractor 4",
        "k": "ڕاستەوخۆی کوردی سۆرانی|هەڵە ١|هەڵە ٢|هەڵە ٣|هەڵە ٤",
        "a": "الخيار الصحيح بالعربية|مشتت ١|مشتت ٢|مشتت ٣|مشتت ٤"
      }
    ]
  }
}

Rules:
- Exactly ${questionCount} questions inside chapters["1"]
- Every question text (q) MUST end with a question mark (?)
- "e" must contain English options pipe-delimited (5 total, first is correct)
- "k" must contain Kurdish Sorani translations pipe-delimited (5 total, first is correct)
- "a" must contain Arabic translations pipe-delimited (5 total, first is correct)
- JSON ONLY`;

        console.log('🤖 Calling Groq API...');

        const message = await groq.chat.completions.create({
            model: 'llama-3.1-8b-instant',
            max_tokens: 2048,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ]
        });

        console.log('✅ Got response from Groq');

        let responseText = '';
        if (message && message.choices && message.choices.length > 0) {
            responseText = message.choices[0].message?.content || '';
        }

        if (!responseText) {
            throw new Error('Empty response from Groq');
        }

        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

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

        let rawList = quiz.chapters?.["1"] || quiz.questions || [];
        rawList = rawList.slice(0, questionCount);

        const mappedQuestions = rawList.map((q, i) => {
            let questionText = q.q || q.question || `Question ${i + 1}?`;
            if (!questionText.endsWith('?')) {
                questionText += '?';
            }

            const defaultEn = "Correct Option|Distractor 1|Distractor 2|Distractor 3|Distractor 4";
            const defaultKu = "وەڵامی ڕاست|هەڵە ١|هەڵە ٢|هەڵە ٣|هەڵە ٤";
            const defaultAr = "الخيار الصحيح|مشتت ١|مشتت ٢|مشتت ٣|مشتت ٤";

            return {
                q: questionText,
                v: q.v || 'B1',
                e: q.e || defaultEn,
                k: q.k || defaultKu,
                a: q.a || defaultAr
            };
        });

        const finalQuiz = {
            title: quiz.title || "AI Generated Quiz",
            language: quiz.language || "en",
            chapters: {
                "1": mappedQuestions
            }
        };

        console.log(`✅ Generated ${mappedQuestions.length} multi-language format items successfully\n`);

        res.json({ 
            success: true,
            quiz: finalQuiz
        });

    } catch (error) {
        console.error('❌ Error:', error.message);
        res.status(500).json({ 
            error: `Error: ${error.message}` 
        });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'Server running',
        groq: groq ? 'Ready ✅' : 'Not initialized ❌'
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

async function startServer() {
    const groqReady = await initializeGroq();
    
    const server = app.listen(PORT, () => {
        console.log(`
╔══════════════════════════════════════════════╗
║    🚀 AI QUIZ GENERATOR STARTED 🚀          ║
╚══════════════════════════════════════════════╝

📱 Open: http://localhost:${PORT}
🤖 AI: Groq llama-3.1-8b-instant
${groqReady ? '✅ Status: Ready' : '❌ Status: Need to install groq-sdk'}
        `);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`❌ Port ${PORT} is already in use.`);
        } else {
            console.error('❌ Server error:', err);
        }
        process.exit(1);
    });
}

startServer();
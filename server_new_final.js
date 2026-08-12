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

// API endpoint to generate quiz from story
app.post('/api/generate-quiz', async (req, res) => {
    try {
        const { story, questionCount } = req.body;

        // Check if Groq is initialized
        if (!groq) {
            console.error('❌ Groq not initialized');
            return res.status(500).json({ 
                error: 'Groq SDK not initialized. Please run: npm install groq-sdk && npm start' 
            });
        }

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
        const message = await groq.messages.create({
            model: 'mixtral-8x7b-32768',
            max_tokens: 2048,
            messages: [{
                role: 'user',
                content: prompt
            }]
        });

        console.log('✅ Got response from Groq');

        // Get response text
        let responseText = '';
        if (message && message.content && message.content.length > 0) {
            responseText = message.content[0].text || '';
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
            error: `Error: ${error.message}. Make sure groq-sdk is installed: npm install groq-sdk` 
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'Server running',
        groq: groq ? 'Ready ✅' : 'Not initialized ❌'
    });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
async function startServer() {
    // Initialize Groq first
    const groqReady = await initializeGroq();
    
    if (!groqReady) {
        console.log('\n⚠️  WARNING: Groq SDK not ready');
        console.log('Run this command to fix:');
        console.log('   npm install groq-sdk');
        console.log('\nThen restart the server:\n');
    }

    app.listen(PORT, () => {
        console.log(`
╔══════════════════════════════════════════════╗
║     🚀 AI QUIZ GENERATOR STARTED 🚀          ║
╚══════════════════════════════════════════════╝

📱 Open: http://localhost:${PORT}
🤖 AI: Groq mixtral-8x7b-32768
${groqReady ? '✅ Status: Ready' : '❌ Status: Need to install groq-sdk'}

Step 1: Paste your story
Step 2: Set questions (1-50)
Step 3: Click "Generate Quiz"
Step 4: Download JSON

════════════════════════════════════════════════
        `);
    });
}

startServer();

const express = require('express');
const path = require('path');
const Groq = require('groq-sdk');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Groq client with your API key
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname)));

// API endpoint to generate quiz from story
app.post('/api/generate-quiz', async (req, res) => {
    try {
        const { story, questionCount } = req.body;

        // Validation
        if (!story || story.trim().length === 0) {
            return res.status(400).json({ error: 'Please provide a story or text content' });
        }

        if (story.trim().length < 50) {
            return res.status(400).json({ error: 'Story must be at least 50 characters long' });
        }

        if (!questionCount || questionCount < 1 || questionCount > 50) {
            return res.status(400).json({ error: 'Question count must be between 1 and 50' });
        }

        console.log(`📚 Received story: ${story.length} characters`);
        console.log(`📝 Generating ${questionCount} questions...`);

        // Create prompt for Groq AI
        const prompt = `You are an expert quiz generator. Based on the following story/text, create exactly ${questionCount} multiple-choice quiz questions.

STORY:
${story}

For each question:
1. Create a clear, relevant question about the story content
2. Provide 4 multiple-choice options (A, B, C, D)
3. Identify the correct answer

Return the response ONLY as valid JSON in this exact format:
{
  "title": "Generated Quiz",
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct_answer": 0
    }
  ]
}

IMPORTANT RULES:
- Generate EXACTLY ${questionCount} questions
- Each question must have EXACTLY 4 options
- correct_answer must be 0, 1, 2, or 3 (index of the correct option)
- Make questions test understanding of the story
- Vary difficulty levels
- Return ONLY the JSON, no other text`;

        // Call Groq API to generate questions
        console.log('🤖 Calling Groq API...');
        
        const message = await groq.messages.create({
            model: 'mixtral-8x7b-32768',
            max_tokens: 2048,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ]
        });

        // Extract the response
        let responseText = message.content[0].type === 'text' ? message.content[0].text : '';
        
        console.log('✅ Received response from Groq');
        console.log('📦 Raw response (first 200 chars):', responseText.substring(0, 200));

        // Clean up the response (remove markdown code blocks if present)
        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        // Parse the JSON response
        let quiz;
        try {
            quiz = JSON.parse(responseText);
        } catch (parseError) {
            console.error('❌ Failed to parse response:', parseError);
            // Try to extract JSON from the response
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                quiz = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Could not parse AI response as valid JSON');
            }
        }

        // Validate the quiz structure
        if (!quiz.questions || !Array.isArray(quiz.questions)) {
            throw new Error('Invalid response format: missing questions array');
        }

        console.log(`📊 Generated ${quiz.questions.length} questions`);

        // Ensure we have the requested number of questions
        if (quiz.questions.length !== questionCount) {
            console.log(`⚠️  Expected ${questionCount} questions, got ${quiz.questions.length}. Adjusting...`);
            quiz.questions = quiz.questions.slice(0, questionCount);
        }

        // Validate and fix each question
        quiz.questions = quiz.questions.map((q, index) => ({
            id: index + 1,
            question: q.question || `Question ${index + 1}`,
            options: Array.isArray(q.options) && q.options.length === 4 
                ? q.options 
                : ['Option A', 'Option B', 'Option C', 'Option D'],
            correct_answer: typeof q.correct_answer === 'number' && q.correct_answer >= 0 && q.correct_answer <= 3
                ? q.correct_answer 
                : 0
        }));

        console.log(`✅ Successfully generated ${quiz.questions.length} quiz questions`);

        res.json({ 
            success: true, 
            quiz,
            message: `Generated ${quiz.questions.length} questions from your story`
        });

    } catch (error) {
        console.error('❌ Error generating quiz:', error.message);
        res.status(500).json({ 
            error: error.message || 'Failed to generate quiz. Please try again with different content.'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'Quiz Generator Server is running', timestamp: new Date() });
});

// Serve index.html from root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║       🚀 AI QUIZ GENERATOR STARTED 🚀      ║
╚════════════════════════════════════════════╝

📊 Server Information:
   • URL: http://localhost:${PORT}
   • Model: Groq mixtral-8x7b-32768
   • Status: Running ✅

📖 How to use:
   1. Open http://localhost:${PORT} in your browser
   2. Paste your story or text content
   3. Set number of questions (1-50)
   4. Click "Generate Quiz"
   5. Download the JSON file

🎯 Features:
   • AI-powered question generation
   • Supports any educational content
   • Generates multiple-choice questions
   • Auto-download as JSON

💡 Ready to generate quizzes!
════════════════════════════════════════════
    `);
});

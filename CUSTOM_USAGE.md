# How to Create Your Own Quiz Content

## Creating JSON Files

### Simple Format

Create a file called `my-quiz.json`:

```json
{
  "title": "My Quiz Topic",
  "content": "Your educational content goes here. Write one or more paragraphs about the topic."
}
```

### Extended Format

```json
{
  "title": "Advanced Chemistry",
  "description": "A quiz about basic chemistry concepts",
  "content": "Atoms are the basic units of matter. Molecules form when atoms bond together. Chemical reactions involve the breaking and forming of bonds.",
  "subject": "Chemistry",
  "difficulty": "intermediate",
  "keywords": ["chemistry", "atoms", "reactions"]
}
```

## Content Guidelines

### ✅ DO:
- Write clear, educational content
- Include specific facts and concepts
- Use 100-500 words for 5-10 questions
- Organize content logically
- Include definitions and examples

### ❌ DON'T:
- Write unclear or vague content
- Use very short content (< 50 chars)
- Include overly complex jargon without explanation
- Mix multiple unrelated topics

## Example Scenarios

### Scenario 1: Science Quiz

**File:** `biology.json`

```json
{
  "title": "Photosynthesis",
  "content": "Photosynthesis is the process by which plants convert light into chemical energy. It occurs in the chloroplasts of plant cells. The process requires water, carbon dioxide, and sunlight. It produces glucose and oxygen. Photosynthesis has two stages: light-dependent and light-independent reactions.",
  "subject": "Biology",
  "difficulty": "intermediate"
}
```

### Scenario 2: History Quiz

**File:** `history.json`

```json
{
  "title": "American Civil War",
  "content": "The American Civil War lasted from 1861 to 1865. It was fought between the Union and the Confederacy. The war resulted in the abolition of slavery. Key battles included Gettysburg, Shiloh, and Antietam. President Abraham Lincoln led the Union during the war.",
  "subject": "History",
  "difficulty": "intermediate"
}
```

### Scenario 3: Language Learning

**File:** `spanish.json`

```json
{
  "title": "Spanish Vocabulary",
  "content": "Hello is 'Hola' in Spanish. Good morning is 'Buenos días'. How are you is 'Cómo estás'. I am fine is 'Estoy bien'. Thank you is 'Gracias'. Please is 'Por favor'. Water is 'Agua'. Food is 'Comida'.",
  "subject": "Spanish",
  "difficulty": "beginner"
}
```

## Best Practices

✓ Be specific with facts  
✓ Include dates, names, numbers  
✓ Provide examples  
✓ Define technical terms  
✓ Organize logically  
✓ Use 300-500 words for best results  

## Content Length Recommendations

| Questions | Recommended Content |
|-----------|-------------------|
| 1-5 | 100-300 words |
| 6-10 | 300-600 words |
| 11-20 | 600-1000 words |
| 21-50 | 1000-3000 words |

## Validating Your JSON

### Online Validator
Use: https://jsonlint.com/

### Common JSON Errors

❌ Wrong - Missing quotes:
```json
{ title: "My Quiz" }
```

✅ Correct:
```json
{ "title": "My Quiz" }
```

❌ Wrong - Trailing comma:
```json
{ "title": "Quiz", }
```

✅ Correct:
```json
{ "title": "Quiz" }
```

## Step-by-Step Workflow

1. **Write Content**
   - Use a text editor
   - Write educational material
   - Proofread

2. **Format as JSON**
   - Use proper JSON syntax
   - Include title and content
   - Validate with https://jsonlint.com/

3. **Save File**
   - Name: `something.json`
   - Extension: `.json` (important!)

4. **Upload to App**
   - Open http://localhost:3000
   - Click upload area
   - Select your JSON file

5. **Generate**
   - Set question count
   - Click "Generate Quiz"
   - Download starts automatically

6. **Use Quiz**
   - Open downloaded JSON
   - Use with Yad's quiz app
   - Or review before using

## File Organization

Create a folder structure:

```
quizzes/
├── biology/
│   ├── photosynthesis.json
│   ├── cells.json
│   └── genetics.json
├── history/
│   ├── civil-war.json
│   └── world-war-2.json
└── languages/
    ├── spanish-beginner.json
    └── french-intermediate.json
```

## Tips for Better Questions

### 1. Be Specific
❌ "Cats are animals"  
✅ "Domestic cats have 18 toes and can jump 6 times their body height"

### 2. Add Context
❌ "Paris is a city"  
✅ "Paris, the capital of France, is known as the City of Light and has a population of over 2 million"

### 3. Include Examples
❌ "Plants need water"  
✅ "Plants need water for photosynthesis. For example, tomato plants need about 1 inch of water per week"

### 4. Define Terms
Include definitions for technical vocabulary

### 5. Vary Information
Cover different aspects and difficulty levels

## Quality Checklist

- [ ] Content is accurate
- [ ] Content is clear and well-organized
- [ ] JSON is valid (checked with validator)
- [ ] Title is descriptive
- [ ] Content length is appropriate
- [ ] File has .json extension
- [ ] No sensitive information included

## Troubleshooting

### Problem: Questions don't match content
**Solution:** Make content more specific and detailed

### Problem: Questions are too similar
**Solution:** Expand content to cover more aspects

### Problem: Wrong difficulty level
**Solution:** Adjust content complexity

### Problem: Invalid JSON error
**Solution:** Check syntax with https://jsonlint.com/

## Generating Quizzes

1. Upload your JSON file
2. Set question count (1-50)
3. Click "Generate Quiz"
4. Download starts in 2-10 seconds
5. File format: `quiz_[timestamp].json`

## Using Generated Quizzes

The downloaded file is ready to use with:
- Yad's quiz app
- LMS platforms
- Quiz games
- Educational tools

## Examples Library

See `example.json` in project folder for a working example!

---

**Ready to create quizzes?** Start with your first JSON file! 📝

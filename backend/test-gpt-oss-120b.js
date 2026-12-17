import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const testGptOss120b = async() => {
    console.log('🧪 Testing GPT OSS 120B model integration...\n');

    const sampleContent = `
    JavaScript is a high-level, interpreted programming language that was created by Brendan Eich in 1995.
    It is one of the core technologies of the World Wide Web, alongside HTML and CSS.
    JavaScript enables interactive web pages and is an essential part of web applications.
    The language supports event-driven, functional, and imperative programming styles.
    Modern JavaScript includes features like arrow functions, promises, async/await, and modules.
  `;

    const prompt = `Generate a quiz with 3 questions based on the following content. Return ONLY valid JSON.

JSON Structure:
{
  "title": "Quiz Title",
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A",
      "explanation": "Brief explanation"
    }
  ]
}

Content to base questions on:
${sampleContent}`;

    try {
        console.log('📤 Sending request to Groq API with GPT OSS 120B...');

        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions', {
                model: 'openai/gpt-oss-120b',
                messages: [{
                        role: 'system',
                        content: 'You are an expert quiz generator specialized in extracting key information from text and creating educational questions. Always respond with valid JSON only.'
                    },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7,
                max_tokens: 2000
            }, {
                headers: {
                    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('✅ Response received!\n');
        console.log('Model used:', response.data.model);
        console.log('Tokens used:', response.data.usage);
        console.log('\n📝 Generated Quiz:\n');

        const aiResponse = response.data.choices[0].message.content;
        const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
        const quizData = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);

        console.log(JSON.stringify(quizData, null, 2));
        console.log('\n✅ Test completed successfully!');
        console.log(`Generated ${quizData.questions.length} questions`);

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
        process.exit(1);
    }
};

testGptOss120b();
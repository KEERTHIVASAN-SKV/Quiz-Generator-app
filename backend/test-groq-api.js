import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing Groq API Connection...\n');
console.log('API Key:', process.env.GROQ_API_KEY ? '✅ Present' : '❌ Missing');
console.log('API Key Length:', process.env.GROQ_API_KEY ? process.env.GROQ_API_KEY.length : 0);

const testGroqAPI = async() => {
    try {
        console.log('\n📤 Sending request to Groq API...\n');

        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions', {
                model: 'meta-llama/llama-4-scout-17b-16e-instruct',
                messages: [{
                        role: 'system',
                        content: 'You are a helpful assistant. Respond with a simple JSON array of 2 quiz questions.'
                    },
                    {
                        role: 'user',
                        content: 'Generate 2 simple multiple choice questions about JavaScript.'
                    }
                ],
                temperature: 0.7,
                max_tokens: 500
            }, {
                headers: {
                    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('✅ SUCCESS! Groq API is working with Llama 4 Scout\n');
        console.log('Model:', response.data.model);
        console.log('Response:', response.data.choices[0].message.content);
    } catch (error) {
        console.log('❌ ERROR!\n');

        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Status Text:', error.response.statusText);
            console.log('Error Data:', JSON.stringify(error.response.data, null, 2));
        } else if (error.request) {
            console.log('No response received:', error.message);
        } else {
            console.log('Setup error:', error.message);
        }
    }
};

testGroqAPI();
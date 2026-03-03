# 🚀 Quick Setup Guide - AI Quiz Generator

## Model Information
This application uses **meta-llama/llama-4-scout-17b-16e-instruct** via Groq API for:
- PDF text extraction and comprehension
- Intelligent quiz question generation
- Educational content analysis

## Setup Steps

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

Create `backend/.env` file:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/quiz-generator
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

### 3. Get Groq API Key (Free)

1. Visit https://console.groq.com
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into your `.env` file

**Free Tier**: 30 requests/minute - perfect for development!

### 4. Start MongoDB

Make sure MongoDB is running on your system:

**macOS:**
```bash
brew services start mongodb-community
```

**Windows:**
```bash
net start MongoDB
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 5. Test Llama 4 Scout Integration

Before starting the full app, test the AI model:

```bash
cd backend
node test-llama4-scout.js
```

You should see:
- ✅ Connection to Groq API
- Model confirmation: meta-llama/llama-4-scout-17b-16e-instruct
- Sample quiz generated with 3 questions

### 6. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on http://localhost:5001

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on http://localhost:3000

### 7. Test the Application

1. Open http://localhost:3000
2. Click "Generate Quiz Now"
3. Either:
   - Upload a PDF file (max 10MB)
   - Paste text content (min 50 characters)
4. Select quiz type and number of questions
5. Click "Generate Quiz"

## Troubleshooting

### API Key Issues
- Verify your Groq API key is correct
- Check you haven't exceeded rate limits (30 req/min)
- Ensure no extra spaces in the `.env` file

### MongoDB Connection
- Ensure MongoDB is running
- Check the connection string in `.env`
- Try: `mongodb://127.0.0.1:27017/quiz-generator`

### PDF Upload Issues
- Ensure PDF contains readable text (not scanned images)
- File size must be under 10MB
- Check file permissions

### Model Not Found
If you get a model error, the Llama 4 Scout model might not be available yet. Fallback options:
- `llama-3.3-70b-versatile` (current production model)
- `llama-3.1-70b-versatile` (stable alternative)

Update in `backend/services/aiService.js` line 103.

## Features to Test

1. **Multiple Choice Quiz**: 4 options per question
2. **True/False Quiz**: Statement-based questions
3. **Short Answer Quiz**: Open-ended questions
4. **Mixed Quiz**: Combination of all types
5. **PDF Upload**: Test with educational PDFs
6. **Text Input**: Paste study notes or articles
7. **Quiz Library**: Save and manage quizzes
8. **Results View**: Score calculation and explanations

## Next Steps

- Customize quiz generation prompts in `backend/services/aiService.js`
- Adjust UI styling in `frontend/src/` components
- Add more quiz types or features
- Deploy to production (see DEPLOYMENT.md)

Happy quiz generating! 🎓

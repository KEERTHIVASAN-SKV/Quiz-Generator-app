# ⚡ Quick Start - AI Quiz Generator

## 🎯 One-Command Setup

```bash
# Install all dependencies
npm install && cd backend && npm install && cd ../frontend && npm install && cd ..
```

## 🔑 Configure API Key

1. Get free API key: https://console.groq.com
2. Create `backend/.env`:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/quiz-generator
GROQ_API_KEY=your_actual_api_key_here
NODE_ENV=development
```

## 🧪 Test Model (Optional but Recommended)

```bash
cd backend
node test-llama4-scout.js
```

Expected output:
```
🧪 Testing Llama 4 Scout model integration...
📤 Sending request to Groq API with Llama 4 Scout...
✅ Response received!
Model used: meta-llama/llama-4-scout-17b-16e-instruct
📝 Generated Quiz:
{
  "title": "JavaScript Basics Quiz",
  "questions": [...]
}
✅ Test completed successfully!
```

## 🚀 Run Application

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## 🌐 Access

Open browser: http://localhost:3000

## 📝 Quick Test

1. Click "Generate Quiz Now"
2. Paste this text:
```
Python is a high-level programming language created by Guido van Rossum in 1991.
It emphasizes code readability with significant whitespace.
Python supports multiple programming paradigms including procedural, object-oriented, and functional programming.
```
3. Select "Multiple Choice"
4. Choose 5 questions
5. Click "Generate Quiz"

## 🎓 Model Info

- **Model:** meta-llama/llama-4-scout-17b-16e-instruct
- **Provider:** Groq
- **Speed:** ~1-2 seconds per quiz
- **Free Tier:** 30 requests/minute

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB error | Start MongoDB: `brew services start mongodb-community` |
| Port in use | Change PORT in backend/.env |
| API key error | Verify key at https://console.groq.com |
| Model not found | Check MODEL_INFO.md for fallback options |

## 📚 Documentation

- Full setup: `SETUP_GUIDE.md`
- Model details: `MODEL_INFO.md`
- Changes made: `CHANGES.md`
- Main readme: `README.md`

## ✅ Success Checklist

- [ ] Dependencies installed
- [ ] MongoDB running
- [ ] API key configured
- [ ] Test script passes
- [ ] Backend running on :5001
- [ ] Frontend running on :3000
- [ ] Quiz generated successfully

---

**Need help?** Check SETUP_GUIDE.md for detailed instructions.

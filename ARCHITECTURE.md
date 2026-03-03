# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (React + Vite Frontend)                      │
│                     http://localhost:3000                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/REST API
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      EXPRESS SERVER                             │
│                   http://localhost:5001                         │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              Quiz Routes & Controllers                   │  │
│  │  • POST /api/quiz/generate                              │  │
│  │  • GET  /api/quiz                                       │  │
│  │  • GET  /api/quiz/:id                                   │  │
│  │  • DELETE /api/quiz/:id                                 │  │
│  └─────────────────────────────────────────────────────────┘  │
│                             │                                   │
│  ┌──────────────────────────┼──────────────────────────────┐  │
│  │                          │                               │  │
│  │  ┌───────────────┐  ┌────▼──────────┐  ┌─────────────┐ │  │
│  │  │ PDF Service   │  │ AI Service    │  │ Quiz Model  │ │  │
│  │  │               │  │               │  │             │ │  │
│  │  │ • pdf-parse   │  │ • Groq API    │  │ • Mongoose  │ │  │
│  │  │ • Text clean  │  │ • Llama 4     │  │ • Schema    │ │  │
│  │  └───────────────┘  └───────────────┘  └─────────────┘ │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
                ▼                         ▼
    ┌───────────────────┐    ┌───────────────────────┐
    │   MongoDB         │    │   Groq API            │
    │   Database        │    │   (Llama 4 Scout)     │
    │                   │    │                       │
    │   • Quizzes       │    │   • Text Analysis     │
    │   • Questions     │    │   • Quiz Generation   │
    │   • Metadata      │    │   • JSON Response     │
    └───────────────────┘    └───────────────────────┘
```

## Data Flow

### 1. Quiz Generation Flow

```
User Input (PDF/Text)
        │
        ▼
┌───────────────────┐
│  Frontend Form    │
│  • File upload    │
│  • Text input     │
│  • Quiz settings  │
└─────────┬─────────┘
          │
          │ POST /api/quiz/generate
          │ (multipart/form-data)
          ▼
┌───────────────────┐
│  Quiz Controller  │
│  • Validate input │
│  • Check file     │
└─────────┬─────────┘
          │
          ├─────────────────┐
          │                 │
          ▼                 ▼
┌──────────────┐   ┌──────────────┐
│ PDF Service  │   │ Text Input   │
│ Extract text │   │ Direct use   │
└──────┬───────┘   └──────┬───────┘
       │                  │
       └────────┬─────────┘
                │
                ▼
        ┌───────────────┐
        │  AI Service   │
        │  • Build      │
        │    prompt     │
        │  • Call Groq  │
        │  • Parse JSON │
        └───────┬───────┘
                │
                │ Groq API Call
                │ model: llama-4-scout
                ▼
        ┌───────────────────┐
        │  Llama 4 Scout    │
        │  • Analyze text   │
        │  • Generate Qs    │
        │  • Create JSON    │
        └───────┬───────────┘
                │
                │ JSON Response
                ▼
        ┌───────────────┐
        │ Quiz Model    │
        │ • Validate    │
        │ • Save to DB  │
        └───────┬───────┘
                │
                ▼
        ┌───────────────┐
        │  MongoDB      │
        │  Store quiz   │
        └───────┬───────┘
                │
                │ Return quiz object
                ▼
        ┌───────────────┐
        │  Frontend     │
        │  Display quiz │
        └───────────────┘
```

### 2. Quiz Taking Flow

```
User selects quiz
        │
        ▼
GET /api/quiz/:id
        │
        ▼
Fetch from MongoDB
        │
        ▼
Display questions
        │
        ▼
User answers
        │
        ▼
Calculate score (frontend)
        │
        ▼
Show results
```

## Component Breakdown

### Frontend Components

```
src/
├── App.jsx                 # Main app router
├── main.jsx               # Entry point
├── index.css              # Global styles
│
├── pages/
│   ├── LandingPage.jsx    # Home page
│   ├── GenerateQuiz.jsx   # Quiz creation form
│   ├── QuizView.jsx       # Quiz taking interface
│   ├── QuizResults.jsx    # Results display
│   └── QuizLibrary.jsx    # Saved quizzes list
│
├── components/
│   └── QuizCard.jsx       # Quiz preview card
│
└── services/
    └── api.js             # Axios API client
```

### Backend Structure

```
backend/
├── server.js              # Express app setup
│
├── controllers/
│   └── quizController.js  # Request handlers
│       • createQuiz()
│       • getQuizzes()
│       • getQuizById()
│       • deleteQuiz()
│       • getQuizStats()
│
├── models/
│   └── Quiz.js            # MongoDB schema
│       • title
│       • quizType
│       • questions[]
│       • createdAt
│
├── routes/
│   └── quizRoutes.js      # API endpoints
│
└── services/
    ├── aiService.js       # Groq API integration
    │   • generateQuiz()
    │   • getPromptForQuizType()
    │
    └── pdfService.js      # PDF processing
        • extractTextFromPDF()
```

## AI Service Architecture

### Prompt Engineering

```
User Content
     │
     ▼
┌─────────────────────┐
│ Content Preparation │
│ • Truncate to 4000  │
│ • Clean whitespace  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Prompt Builder      │
│ • Base instructions │
│ • Quiz type rules   │
│ • JSON structure    │
│ • Content context   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ System Message      │
│ "You are an expert  │
│  quiz generator..." │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ User Message        │
│ Full prompt with    │
│ content and rules   │
└──────────┬──────────┘
           │
           ▼
    Groq API Call
```

### Response Processing

```
Groq API Response
     │
     ▼
┌─────────────────────┐
│ Extract JSON        │
│ • Regex match       │
│ • Parse JSON        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Validate Structure  │
│ • Check questions[] │
│ • Verify options    │
│ • Check answers     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Return Quiz Data    │
│ • title             │
│ • questions[]       │
└─────────────────────┘
```

## Database Schema

### Quiz Collection

```javascript
{
  _id: ObjectId,
  title: String,
  quizType: String,  // 'multiple-choice' | 'true-false' | 'short-answer' | 'mixed'
  questions: [
    {
      question: String,
      options: [String],  // [] for short-answer
      correctAnswer: String,
      explanation: String
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Quiz Management

| Method | Endpoint | Description | Request | Response |
|--------|----------|-------------|---------|----------|
| POST | `/api/quiz/generate` | Create new quiz | FormData (file/text) | Quiz object |
| GET | `/api/quiz` | Get all quizzes | Query params | Quiz[] |
| GET | `/api/quiz/:id` | Get single quiz | - | Quiz object |
| DELETE | `/api/quiz/:id` | Delete quiz | - | Success message |
| GET | `/api/quiz/stats` | Get statistics | - | Stats object |

## Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Multer** - File upload
- **pdf-parse** - PDF extraction

### AI/ML
- **Groq API** - AI inference
- **Llama 4 Scout 17B** - Language model
- **OpenAI-compatible API** - Standard interface

## Security Considerations

### Input Validation
- File size limits (10MB)
- File type validation (PDF only)
- Content length checks (50-50000 chars)
- Sanitization of user input

### API Security
- API key in environment variables
- CORS configuration
- Error message sanitization
- Rate limiting (via Groq)

### Data Protection
- No PII storage
- Quiz data only
- Secure MongoDB connection
- Environment-based config

## Performance Optimization

### Frontend
- Code splitting (React Router)
- Lazy loading components
- Optimized re-renders
- Cached API responses

### Backend
- Efficient PDF parsing
- Content truncation (4000 chars)
- Database indexing
- Error handling

### AI Service
- Optimized prompts
- Token limit management
- Response caching potential
- Fallback models

## Scalability

### Current Limits
- Groq free tier: 30 req/min
- MongoDB: Local instance
- File uploads: 10MB max
- Concurrent users: ~10-20

### Scaling Options
1. **Groq paid tier** - Higher rate limits
2. **MongoDB Atlas** - Cloud database
3. **Load balancing** - Multiple servers
4. **Caching layer** - Redis for responses
5. **CDN** - Static asset delivery

## Monitoring

### Key Metrics
- API response times
- Quiz generation success rate
- Token usage per request
- Database query performance
- Error rates

### Logging
- Console logs for development
- Structured logging for production
- Error tracking
- Performance monitoring

---

**Architecture Version**: 1.0.0  
**Last Updated**: March 3, 2026  
**Model**: meta-llama/llama-4-scout-17b-16e-instruct

# 🤖 Llama 4 Scout Model Information

## Model Details

**Full Name:** `meta-llama/llama-4-scout-17b-16e-instruct`

**Provider:** Groq (via OpenAI-compatible API)

**Size:** 17 billion parameters

**Type:** Instruction-tuned language model

## Capabilities

### Text Extraction
- Excellent at understanding and extracting key information from documents
- Maintains context across long passages
- Identifies important concepts, facts, and relationships

### Question Generation
- Creates well-structured educational questions
- Follows specific format requirements (JSON)
- Generates appropriate difficulty levels
- Provides clear explanations

### Supported Quiz Types
1. **Multiple Choice** - 4 options with one correct answer
2. **True/False** - Statement evaluation questions
3. **Short Answer** - Open-ended questions
4. **Mixed** - Combination of all types

## API Configuration

```javascript
{
  model: 'meta-llama/llama-4-scout-17b-16e-instruct',
  temperature: 0.7,        // Creativity level (0.0-1.0)
  max_tokens: 2000,        // Maximum response length
  top_p: 1.0,              // Nucleus sampling (default)
}
```

## Performance Characteristics

| Metric | Value | Notes |
|--------|-------|-------|
| Speed | ~100-200 tokens/sec | Via Groq's LPU inference |
| Context Window | 8,192 tokens | Input + output combined |
| Rate Limit (Free) | 30 requests/min | Groq free tier |
| Rate Limit (Paid) | Higher | Check Groq pricing |
| Latency | <1 second | Typical response time |

## Optimal Use Cases

✅ **Best For:**
- Educational content generation
- Quiz and test creation
- Study guide development
- Instruction-following tasks
- Structured output (JSON, etc.)
- Content summarization

❌ **Not Ideal For:**
- Creative writing (use larger models)
- Complex reasoning (use 70B+ models)
- Code generation (use specialized models)
- Real-time chat (use faster models)

## Prompt Engineering Tips

### 1. Be Specific
```javascript
// Good
"Generate 5 multiple-choice questions about photosynthesis with 4 options each"

// Bad
"Make some questions about plants"
```

### 2. Use Structured Formats
```javascript
// Provide exact JSON structure
"Return ONLY valid JSON in this format: {...}"
```

### 3. Set Clear Constraints
```javascript
// Specify requirements
"Each question must have exactly 4 options"
"Correct answer must be one of the provided options"
```

### 4. Provide Context
```javascript
// Include relevant content
"Based on the following text about JavaScript: [content]"
```

## Temperature Settings

| Temperature | Behavior | Use Case |
|-------------|----------|----------|
| 0.0 - 0.3 | Deterministic | Factual quizzes, consistent output |
| 0.4 - 0.7 | Balanced | General quiz generation (default) |
| 0.8 - 1.0 | Creative | Varied questions, diverse options |

**Current Setting:** 0.7 (balanced creativity and consistency)

## Token Usage

### Typical Request
- Input: ~500-1000 tokens (prompt + content)
- Output: ~800-1500 tokens (quiz JSON)
- Total: ~1300-2500 tokens per quiz

### Cost Estimation (Groq Pricing)
- Free tier: 30 requests/min (no cost)
- Paid tier: Check https://groq.com/pricing

## Error Handling

### Common Issues

1. **Rate Limit Exceeded**
   - Error: 429 Too Many Requests
   - Solution: Wait 60 seconds or upgrade plan

2. **Invalid JSON Response**
   - Error: JSON parse error
   - Solution: Improve prompt structure, add validation

3. **Context Length Exceeded**
   - Error: 400 Bad Request
   - Solution: Truncate input content to <4000 chars

4. **Model Not Available**
   - Error: Model not found
   - Solution: Check model name or use fallback

## Fallback Models

If Llama 4 Scout is unavailable:

1. `llama-3.3-70b-versatile` (larger, more capable)
2. `llama-3.1-70b-versatile` (stable, proven)
3. `mixtral-8x7b-32768` (good alternative)

## Monitoring

### Key Metrics to Track
- Response time (should be <2 seconds)
- Token usage per request
- Error rate
- Quiz quality (user feedback)
- JSON parsing success rate

### Logging
Check backend console for:
```
✅ Generated X questions using Llama 4 Scout
📊 PDF Stats: X pages, Y characters extracted
```

## Resources

- **Groq Console:** https://console.groq.com
- **API Docs:** https://console.groq.com/docs
- **Model Card:** https://huggingface.co/meta-llama
- **Rate Limits:** https://console.groq.com/settings/limits

## Updates

**Last Updated:** March 3, 2026

**Version:** 1.0.0

**Status:** ✅ Active and tested

---

For questions or issues, check the troubleshooting section in SETUP_GUIDE.md

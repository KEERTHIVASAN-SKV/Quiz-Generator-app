import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { getQuizById } from '../services/api';

const formatLabels = {
  'multiple-choice': 'Multiple choice',
  'true-false': 'True or false',
  'short-answer': 'Short answer',
  mixed: 'Mixed practice',
};

function QuizView() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadQuiz = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getQuizById(id);
        setQuiz(data);
      } catch (requestError) {
        setError(requestError.response?.data?.error || 'This quiz could not be opened.');
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [id]);

  const questions = quiz?.questions || [];
  const question = questions[currentQuestion];
  const answeredCount = Object.values(answers).filter((answer) => typeof answer === 'string' && answer.trim()).length;
  const currentAnswer = answers[currentQuestion] || '';
  const progress = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  const selectAnswer = (answer) => {
    setAnswers((previous) => ({ ...previous, [currentQuestion]: answer }));
  };

  const calculateScore = () => questions.reduce(
    (score, item, index) => score + (answers[index] === item.correctAnswer ? 1 : 0),
    0,
  );

  const moveTo = (index) => {
    setCurrentQuestion(Math.max(0, Math.min(questions.length - 1, index)));
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  if (loading) {
    return <AppShell className="quiz-page"><div className="page-container"><div className="quiz-loading"><span className="button-spinner" />Loading your quiz…</div></div></AppShell>;
  }

  if (error || !quiz || !question) {
    return (
      <AppShell className="quiz-page">
        <div className="page-container">
          <div className="quiz-error">
            <span className="empty-icon"><Icon name="file" size={22} /></span>
            <h1>Quiz unavailable</h1>
            <p>{error || 'This quiz does not contain any questions.'}</p>
            <Link to="/library" className="button button-primary"><Icon name="arrow-left" size={16} /> Back to library</Link>
          </div>
        </div>
      </AppShell>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <AppShell className="quiz-page results-page">
        <div className="page-container">
          <div className="quiz-crumb"><Link to="/library"><Icon name="arrow-left" size={16} /> Library</Link><span>/</span><span>Review</span></div>
          <section className="results-heading">
            <div className="results-score-mark" style={{ '--score': `${percentage}%` }}><span>{percentage}<small>%</small></span></div>
            <div className="results-title">
              <p className="eyebrow"><span className="eyebrow-rule" />Session complete</p>
              <h1>{score === questions.length ? 'Excellent work.' : 'Good work showing up.'}</h1>
              <p>You got <strong>{score} of {questions.length}</strong> questions right. Review your answers below and keep what you learned.</p>
            </div>
          </section>
          <div className="results-toolbar">
            <h2>Answer review <span className="result-count">{questions.length}</span></h2>
            <div className="results-actions">
              <button type="button" className="button button-secondary" onClick={restartQuiz}><Icon name="rotate" size={16} /> Try again</button>
              <Link to="/library" className="button button-primary">Back to library <Icon name="arrow-right" size={16} /></Link>
            </div>
          </div>
          <div className="review-list">
            {questions.map((item, index) => {
              const isCorrect = answers[index] === item.correctAnswer;
              return (
                <article className={`review-item${isCorrect ? ' is-correct' : ' is-incorrect'}`} key={item._id || index}>
                  <div className="review-status"><Icon name={isCorrect ? 'circle-check' : 'circle-x'} size={19} /></div>
                  <div className="review-body">
                    <span className="review-number">QUESTION {String(index + 1).padStart(2, '0')}</span>
                    <h3>{item.question}</h3>
                    <p className="review-answer"><span>Your answer</span><strong>{answers[index]?.trim() || 'Not answered'}</strong></p>
                    {!isCorrect && <p className="review-answer correct-answer"><span>Correct answer</span><strong>{item.correctAnswer}</strong></p>}
                    {item.explanation && <p className="review-explanation">{item.explanation}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </AppShell>
    );
  }

  const format = formatLabels[quiz.quizType] || 'Practice';
  return (
    <AppShell className="quiz-page">
      <div className="page-container quiz-container">
        <div className="quiz-crumb"><Link to="/library"><Icon name="arrow-left" size={16} /> Library</Link><span>/</span><span>{quiz.title}</span></div>

        <div className="quiz-workspace">
          <aside className="question-rail">
            <div className="rail-heading">
              <span className="rail-label">YOUR SESSION</span>
              <h1>{quiz.title}</h1>
              <span className="quiz-type-label"><Icon name="layers" size={14} />{format}</span>
            </div>
            <div className="rail-progress-copy"><span>Progress</span><strong>{answeredCount} / {questions.length} answered</strong></div>
            <div className="progress-track"><span style={{ width: `${(answeredCount / questions.length) * 100}%` }} /></div>
            <div className="question-index-list" aria-label="Question navigation">
              {questions.map((item, index) => {
                const isAnswered = Boolean(answers[index]?.trim());
                return (
                  <button type="button" key={item._id || index} className={`question-index${currentQuestion === index ? ' is-current' : ''}${isAnswered ? ' is-answered' : ''}`} onClick={() => moveTo(index)} aria-current={currentQuestion === index ? 'step' : undefined}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>Question {index + 1}</span>
                    {isAnswered && <Icon name="check" size={15} />}
                  </button>
                );
              })}
            </div>
            <p className="rail-footnote"><Icon name="clock" size={15} /> Take your time. You can move between questions.</p>
          </aside>

          <section className="question-panel">
            <div className="question-panel-top">
              <span className="question-counter">QUESTION {String(currentQuestion + 1).padStart(2, '0')} <i /> {String(questions.length).padStart(2, '0')}</span>
              <span className="question-format">{format}</span>
            </div>
            <div className="question-progress"><span style={{ width: `${progress}%` }} /></div>
            <div className="question-content">
              <p className="question-kicker">Take a moment to think it through.</p>
              <h2>{question.question}</h2>
              {question.options?.length > 0 ? (
                <div className="answer-options" role="group" aria-label="Answer choices">
                  {question.options.map((option, index) => (
                    <button type="button" key={`${option}-${index}`} className={`answer-option${currentAnswer === option ? ' is-selected' : ''}`} onClick={() => selectAnswer(option)} aria-pressed={currentAnswer === option}>
                      <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                      <span className="answer-check">{currentAnswer === option && <Icon name="check" size={16} />}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="short-answer-field">
                  <label htmlFor="short-answer">Your answer</label>
                  <textarea id="short-answer" value={currentAnswer} onChange={(event) => selectAnswer(event.target.value)} rows={5} placeholder="Write what you remember…" />
                  <span>There’s no rush. Answer in your own words.</span>
                </div>
              )}
            </div>
            <div className="question-navigation">
              <button type="button" className="button button-secondary" onClick={() => moveTo(currentQuestion - 1)} disabled={currentQuestion === 0}><Icon name="arrow-left" size={16} /> Previous</button>
              <span className="nav-answer-count">{answeredCount} of {questions.length} answered</span>
              {currentQuestion < questions.length - 1 ? (
                <button type="button" className="button button-primary" onClick={() => moveTo(currentQuestion + 1)}>Next question <Icon name="arrow-right" size={16} /></button>
              ) : (
                <button type="button" className="button button-primary" onClick={() => setShowResults(true)}>Finish session <Icon name="check" size={17} /></button>
              )}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

export default QuizView;

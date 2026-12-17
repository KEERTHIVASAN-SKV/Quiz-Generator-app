import React from 'react';
import Icon from './Icon';

const formatLabels = {
  'multiple-choice': 'Multiple choice',
  'true-false': 'True or false',
  'short-answer': 'Short answer',
  mixed: 'Mixed practice',
};

function QuizCard({ quiz, onClick, onDelete, formatDate }) {
  return (
    <article className="quiz-card">
      <div className="quiz-card-top">
        <span className="quiz-type-label"><Icon name="layers" size={14} />{formatLabels[quiz.quizType] || quiz.quizType}</span>
        <button type="button" className="icon-button delete-button" onClick={onDelete} aria-label={`Delete ${quiz.title}`}>
          <Icon name="trash" size={16} />
        </button>
      </div>
      <h3>{quiz.title}</h3>
      <div className="quiz-card-meta">
        <span><Icon name="list" size={15} />{quiz.questions.length} questions</span>
        <span><Icon name="clock" size={15} />{formatDate(quiz.createdAt)}</span>
      </div>
      <button type="button" onClick={onClick} className="quiz-card-action">
        Open quiz <Icon name="arrow-up-right" size={16} />
      </button>
    </article>
  );
}

export default QuizCard;

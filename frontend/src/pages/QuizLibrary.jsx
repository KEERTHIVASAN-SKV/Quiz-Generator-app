import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import QuizCard from '../components/QuizCard';
import { deleteQuiz, getQuizStats, getQuizzes } from '../services/api';

const quizTypes = [
  { value: 'multiple-choice', label: 'Multiple choice' },
  { value: 'true-false', label: 'True or false' },
  { value: 'short-answer', label: 'Short answer' },
  { value: 'mixed', label: 'Mixed practice' },
];

function QuizLibrary() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [quizList, quizStats] = await Promise.all([getQuizzes(), getQuizStats()]);
      setQuizzes(quizList);
      setStats(quizStats);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Your library could not be loaded. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id, title, type) => {
    if (!window.confirm(`Delete "${title}" from your library?`)) return;
    try {
      await deleteQuiz(id);
      setQuizzes((items) => items.filter((quiz) => quiz._id !== id));
      setStats((current) => current ? {
        ...current,
        total: Math.max(0, current.total - 1),
        byType: {
          ...current.byType,
          [type]: Math.max(0, (current.byType?.[type] || 0) - 1),
        },
      } : current);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'That quiz could not be deleted. Please try again.');
    }
  };

  const visibleQuizzes = quizzes.filter((quiz) => {
    const matchesType = filter === 'all' || quiz.quizType === filter;
    const matchesSearch = quiz.title.toLowerCase().includes(search.trim().toLowerCase());
    return matchesType && matchesSearch;
  });

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const totalByType = (type) => stats?.byType?.[type] || 0;
  const mostUsedType = quizTypes.reduce((top, type) => totalByType(type.value) > totalByType(top.value) ? type : top, quizTypes[0]);

  return (
    <AppShell className="library-page">
      <div className="page-container">
        <div className="page-intro library-intro">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Your personal study shelf</p>
            <h1 className="page-title">Quiz library</h1>
            <p className="page-subtitle">A home for the topics you’re making time to remember.</p>
          </div>
          <Link to="/generate" className="button button-primary"><Icon name="plus" size={17} /> Create a quiz</Link>
        </div>

        <section className="library-stats" aria-label="Library statistics">
          <div className="stat-block">
            <span className="stat-label">IN YOUR LIBRARY</span>
            <strong>{stats?.total ?? quizzes.length}</strong>
            <span className="stat-caption">quizzes saved</span>
          </div>
          <div className="stat-block">
            <span className="stat-label">MOST PRACTICED</span>
            <strong className="stat-word">{stats?.total ? mostUsedType.label : '—'}</strong>
            <span className="stat-caption">{stats?.total ? `${totalByType(mostUsedType.value)} quizzes` : 'Your patterns will show here'}</span>
          </div>
          <div className="stat-block stat-type-breakdown">
            <span className="stat-label">BY FORMAT</span>
            <div className="format-counts">
              {quizTypes.map((type) => (
                <span key={type.value} title={type.label}><i className={`format-dot format-${type.value}`} />{totalByType(type.value)}</span>
              ))}
            </div>
            <span className="stat-caption">Multiple choice · True/false · Short · Mixed</span>
          </div>
        </section>

        <section className="library-content">
          <div className="library-toolbar">
            <div>
              <h2>All quizzes <span className="result-count">{visibleQuizzes.length}</span></h2>
              <p>Pick up where you left off.</p>
            </div>
            <div className="library-controls">
              <label className="search-field">
                <Icon name="search" size={17} />
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a quiz" aria-label="Search quizzes" />
              </label>
              <label className="filter-field">
                <span className="visually-hidden">Filter by quiz type</span>
                <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                  <option value="all">All formats</option>
                  {quizTypes.map((type) => <option value={type.value} key={type.value}>{type.label}</option>)}
                </select>
              </label>
            </div>
          </div>

          {error && <div className="form-alert library-alert" role="alert"><Icon name="circle-x" size={18} /><span>{error}</span><button type="button" className="text-link" onClick={loadData}>Try again</button></div>}

          {loading ? (
            <div className="library-loading"><span className="button-spinner" /><span>Opening your library…</span></div>
          ) : visibleQuizzes.length > 0 ? (
            <div className="quiz-grid">
              {visibleQuizzes.map((quiz) => (
                <QuizCard
                  key={quiz._id}
                  quiz={quiz}
                  onClick={() => navigate(`/quiz/${quiz._id}`)}
                  onDelete={() => handleDelete(quiz._id, quiz.title, quiz.quizType)}
                  formatDate={formatDate}
                />
              ))}
            </div>
          ) : (
            <div className="empty-library">
              <span className="empty-icon"><Icon name={search || filter !== 'all' ? 'search' : 'book'} size={22} /></span>
              <h3>{search || filter !== 'all' ? 'No matching quizzes' : 'Your shelf is ready.'}</h3>
              <p>{search || filter !== 'all' ? 'Try another title or format.' : 'Create a quiz from your notes and it will be waiting here.'}</p>
              {search || filter !== 'all' ? (
                <button className="text-link" onClick={() => { setSearch(''); setFilter('all'); }}>Clear filters <Icon name="arrow-right" size={15} /></button>
              ) : (
                <Link to="/generate" className="button button-primary">Create your first quiz <Icon name="arrow-right" size={16} /></Link>
              )}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}

export default QuizLibrary;

import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { generateQuiz } from '../services/api';

const quizTypes = [
  { value: 'multiple-choice', label: 'Multiple choice', detail: 'Choose the best answer', icon: 'list' },
  { value: 'true-false', label: 'True or false', detail: 'Check key statements', icon: 'toggle' },
  { value: 'short-answer', label: 'Short answer', detail: 'Recall it in your own words', icon: 'text' },
  { value: 'mixed', label: 'Mixed practice', detail: 'A little of everything', icon: 'layers' },
];

function GenerateQuiz() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [sourceType, setSourceType] = useState('pdf');
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [quizType, setQuizType] = useState('multiple-choice');
  const [numberOfQuestions, setNumberOfQuestions] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const acceptFile = (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.type !== 'application/pdf') {
      setError('Choose a PDF file to continue.');
      setFile(null);
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('This file is larger than 10 MB. Choose a smaller PDF.');
      setFile(null);
      return;
    }
    setFile(selectedFile);
    setError('');
  };

  const handleFileChange = (event) => acceptFile(event.target.files?.[0]);

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    acceptFile(event.dataTransfer.files?.[0]);
  };

  const selectSource = (type) => {
    setSourceType(type);
    setError('');
    if (type === 'pdf') setText('');
    else {
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const clearFile = () => {
    setFile(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (sourceType === 'pdf' && !file) {
      setError('Add a PDF before creating your quiz.');
      return;
    }
    if (sourceType === 'text' && text.trim().length < 50) {
      setError('Add at least 50 characters of text to create a useful quiz.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (sourceType === 'pdf') formData.append('pdf', file);
      formData.append('text', sourceType === 'text' ? text : '');
      formData.append('quizType', quizType);
      formData.append('numberOfQuestions', String(numberOfQuestions));
      const quiz = await generateQuiz(formData);
      navigate(`/quiz/${quiz._id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Quiz generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sourceReady = sourceType === 'pdf' ? Boolean(file) : text.trim().length >= 50;

  return (
    <AppShell className="generate-page">
      <div className="page-container">
        <div className="page-intro">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Your next study session</p>
            <h1 className="page-title">Create a quiz</h1>
            <p className="page-subtitle">Choose what to study and how you want to practice.</p>
          </div>
          <Link to="/library" className="quiet-link"><Icon name="book" size={17} /> Go to library</Link>
        </div>

        <form className="builder-layout" onSubmit={handleSubmit}>
          <div className="builder-main">
            {error && (
              <div className="form-alert" role="alert">
                <Icon name="circle-x" size={19} /><span>{error}</span>
              </div>
            )}

            <section className="form-section source-section">
              <div className="form-section-heading">
                <span className="section-index">01</span>
                <div><h2>Start with your material</h2><p>Bring a PDF or paste in your notes.</p></div>
              </div>
              <div className="source-tabs" role="tablist" aria-label="Material type">
                <button type="button" role="tab" aria-selected={sourceType === 'pdf'} className={`source-tab${sourceType === 'pdf' ? ' is-selected' : ''}`} onClick={() => selectSource('pdf')}>
                  <Icon name="file" size={17} /> Upload a PDF
                </button>
                <button type="button" role="tab" aria-selected={sourceType === 'text'} className={`source-tab${sourceType === 'text' ? ' is-selected' : ''}`} onClick={() => selectSource('text')}>
                  <Icon name="text" size={17} /> Paste text
                </button>
              </div>

              {sourceType === 'pdf' ? (
                <div
                  className={`dropzone${isDragging ? ' is-dragging' : ''}${file ? ' has-file' : ''}`}
                  onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                >
                  <input ref={fileInputRef} id="pdf-upload" type="file" accept="application/pdf,.pdf" onChange={handleFileChange} />
                  {file ? (
                    <div className="uploaded-file">
                      <span className="file-icon"><Icon name="file" size={21} /></span>
                      <div className="file-details"><strong>{file.name}</strong><span>{(file.size / (1024 * 1024)).toFixed(2)} MB · Ready to use</span></div>
                      <button type="button" className="icon-button" aria-label="Remove PDF" onClick={clearFile}><Icon name="close" size={18} /></button>
                    </div>
                  ) : (
                    <label className="dropzone-label" htmlFor="pdf-upload">
                      <span className="upload-icon"><Icon name="upload" size={21} /></span>
                      <strong>Drop your PDF here, or <span>browse files</span></strong>
                      <small>PDF only · Up to 10 MB</small>
                    </label>
                  )}
                </div>
              ) : (
                <div className="text-entry">
                  <label htmlFor="source-text" className="visually-hidden">Study material</label>
                  <textarea id="source-text" value={text} onChange={(event) => setText(event.target.value)} rows={8} placeholder="Paste a passage, your class notes, or a section from a study guide…" />
                  <div className="text-entry-footer">
                    <span>At least 50 characters</span>
                    <span className={text.trim().length >= 50 ? 'character-count is-ready' : 'character-count'}>{text.length} characters</span>
                  </div>
                </div>
              )}
            </section>

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>
                <div><h2>Choose your practice style</h2><p>Pick the format that suits this topic.</p></div>
              </div>
              <div className="type-grid">
                {quizTypes.map((type) => (
                  <button
                    type="button"
                    key={type.value}
                    className={`type-option${quizType === type.value ? ' is-selected' : ''}`}
                    aria-pressed={quizType === type.value}
                    onClick={() => setQuizType(type.value)}
                  >
                    <span className="type-icon"><Icon name={type.icon} size={18} /></span>
                    <span className="type-copy"><strong>{type.label}</strong><small>{type.detail}</small></span>
                    <span className="radio-mark" />
                  </button>
                ))}
              </div>
            </section>

            <section className="form-section question-count-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>
                <div><h2>Set the length</h2><p>Choose between 3 and 20 questions.</p></div>
              </div>
              <div className="count-control">
                <div className="count-description"><strong>Number of questions</strong><span>A shorter set is a good place to start.</span></div>
                <div className="stepper" aria-label="Number of questions">
                  <button type="button" aria-label="Fewer questions" onClick={() => setNumberOfQuestions((count) => Math.max(3, count - 1))} disabled={numberOfQuestions <= 3}><Icon name="minus" size={17} /></button>
                  <output>{numberOfQuestions}</output>
                  <button type="button" aria-label="More questions" onClick={() => setNumberOfQuestions((count) => Math.min(20, count + 1))} disabled={numberOfQuestions >= 20}><Icon name="plus" size={17} /></button>
                </div>
              </div>
              <input className="count-range" type="range" min="3" max="20" value={numberOfQuestions} aria-label="Question count slider" onChange={(event) => setNumberOfQuestions(Number(event.target.value))} style={{ '--range-progress': `${((numberOfQuestions - 3) / 17) * 100}%` }} />
              <div className="range-labels"><span>3 questions</span><span>20 questions</span></div>
            </section>

            <div className="builder-submit">
              <button type="submit" className="button button-primary button-large" disabled={loading || !sourceReady}>
                {loading ? <><span className="button-spinner" /> Building your quiz…</> : <>Generate quiz <Icon name="arrow-right" size={18} /></>}
              </button>
              <span>Your material is used only to create this quiz.</span>
            </div>
          </div>

          <aside className="builder-aside">
            <div className="aside-note">
              <p className="eyebrow">A good session starts here</p>
              <h2>Make it yours.</h2>
              <p>Quizzes work best when they stay close to the material you need to remember. Start with one topic, then adjust the format to match your goal.</p>
              <div className="aside-divider" />
              <div className="aside-tip"><span className="tip-number">01</span><span>Use clear notes or a text-based PDF for the most useful questions.</span></div>
              <div className="aside-tip"><span className="tip-number">02</span><span>Try short answer when you want to practice recall without hints.</span></div>
            </div>
            <div className="session-summary">
              <span className="summary-label">YOUR SESSION</span>
              <div className="summary-row"><span>Source</span><strong>{sourceReady ? (sourceType === 'pdf' ? 'PDF added' : 'Text added') : 'Not added yet'}</strong></div>
              <div className="summary-row"><span>Format</span><strong>{quizTypes.find((type) => type.value === quizType)?.label}</strong></div>
              <div className="summary-row"><span>Questions</span><strong>{numberOfQuestions}</strong></div>
              <div className="summary-progress"><span className={sourceReady ? 'is-complete' : ''} /><span className="is-complete" /><span className="is-complete" /></div>
            </div>
          </aside>
        </form>
      </div>
    </AppShell>
  );
}

export default GenerateQuiz;

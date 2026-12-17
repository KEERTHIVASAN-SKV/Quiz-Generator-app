import React from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';

const steps = [
  {
    number: '01',
    title: 'Bring your material',
    description: 'Start with a class PDF, a set of notes, or a passage you want to understand better.',
    icon: 'file',
  },
  {
    number: '02',
    title: 'Shape your practice',
    description: 'Choose a question style and set a length that fits the time you have.',
    icon: 'layers',
  },
  {
    number: '03',
    title: 'Learn as you go',
    description: 'Answer at your own pace, then review explanations and revisit what needs work.',
    icon: 'target',
  },
];

function LandingPage() {
  return (
    <AppShell className="landing-page">
      <div className="page-container">
        <section className="landing-hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-rule" />A clearer way to study</p>
            <h1>Turn your notes into <em>knowledge that sticks.</em></h1>
            <p className="hero-description">
              Build a focused quiz from the material you already have. Practice actively,
              find the gaps, and make your next study session count.
            </p>
            <div className="hero-actions">
              <Link to="/generate" className="button button-primary">
                Create a quiz <Icon name="arrow-up-right" size={17} />
              </Link>
              <Link to="/library" className="button button-secondary">
                Browse your library <Icon name="arrow-right" size={17} />
              </Link>
            </div>
            <div className="hero-note">
              <Icon name="check" size={15} />
              <span>PDF or text · Four practice formats · Review every answer</span>
            </div>
          </div>

          <div className="study-preview" aria-label="Example quiz preview">
            <div className="preview-topline">
              <span className="preview-label">A study session</span>
              <span className="preview-status"><span /> READY TO BEGIN</span>
            </div>
            <div className="preview-content">
              <div className="preview-meta">
                <span>INTRODUCTION TO BIOLOGY</span>
                <span>05 QUESTIONS</span>
              </div>
              <p className="preview-question">Which structure is responsible for converting light energy into chemical energy?</p>
              <div className="preview-options">
                <div className="preview-option selected"><span className="option-letter">A</span><span>Chloroplast</span><Icon name="circle-check" size={18} /></div>
                <div className="preview-option"><span className="option-letter">B</span><span>Mitochondrion</span></div>
                <div className="preview-option"><span className="option-letter">C</span><span>Ribosome</span></div>
              </div>
            </div>
            <div className="preview-footer">
              <span><Icon name="clock" size={15} /> A few minutes, well spent</span>
              <span className="preview-progress"><i /></span>
            </div>
          </div>
        </section>

        <section className="workflow-section" aria-labelledby="workflow-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">From source to study session</p>
              <h2 id="workflow-title">A simple rhythm for better recall.</h2>
            </div>
            <p>Less setup. More active practice.</p>
          </div>
          <div className="workflow-grid">
            {steps.map((step) => (
              <article className="workflow-step" key={step.number}>
                <div className="step-topline">
                  <span className="step-number">{step.number}</span>
                  <span className="step-icon"><Icon name={step.icon} size={19} /></span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-bottom">
          <p>Start with one topic. Leave with a better sense of what you know.</p>
          <Link to="/generate" className="text-link">Make your first quiz <Icon name="arrow-right" size={16} /></Link>
        </section>
      </div>
    </AppShell>
  );
}

export default LandingPage;

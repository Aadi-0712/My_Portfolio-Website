import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ProjectLinks from './ProjectLinks';
import './CaseStudy.css';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Block = ({ label, children }) => (
  <section className="cs__block">
    <h3 className="eyebrow">{label}</h3>
    <div className="cs__body">{children}</div>
  </section>
);

/** Accessible modal with a project's verified case-study details. */
const CaseStudy = ({ project, onClose }) => {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const cs = project.caseStudy;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll(FOCUSABLE));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="cs"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="cs__scrim" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={panelRef}
        className="cs__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cs-title"
        initial={{ x: '6%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '6%', opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="cs__top">
          <span className="eyebrow">Case study — {project.number}</span>
          <button ref={closeRef} type="button" className="cs__close" onClick={onClose}>
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>

        <header className="cs__header">
          <p className="mono muted">{project.category}</p>
          <h2 id="cs-title" className="cs__title">
            {project.name}
          </h2>
          <p className="cs__lead">{project.description}</p>
          <ul className="cs__stack mono" aria-label="Technology stack">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </header>

        {cs.problem && (
          <Block label="Problem">
            <p>{cs.problem}</p>
          </Block>
        )}

        {cs.approach && (
          <Block label="Approach">
            <p>{cs.approach}</p>
          </Block>
        )}

        {cs.architecture && (
          <Block label="Architecture">
            <dl className="cs__arch">
              {cs.architecture.map(([k, v], i) => (
                <div key={k}>
                  <dt className="mono">
                    <span className="muted">{String(i + 1).padStart(2, '0')}</span> {k}
                  </dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Block>
        )}

        {cs.decisions && (
          <Block label="Key engineering decisions">
            <ul className="cs__list">
              {cs.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Block>
        )}

        {(cs.features || project.highlights) && (
          <Block label="Implemented features">
            <ul className="cs__list">
              {(cs.features || project.highlights).map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Block>
        )}

        <div className="cs__foot">
          <ProjectLinks project={project} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CaseStudy;

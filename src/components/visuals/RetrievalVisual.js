import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// The list (which has real size) is observed; bars animate via variants.
const bar = {
  hidden: { scaleX: 0 },
  show: (i) => ({ scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: i } }),
};

const Bars = ({ widths, accentIndex = -1, delay = 0 }) => (
  <motion.ul className="rv__bars" initial="hidden" whileInView="show" viewport={{ once: true }}>
    {widths.map((w, i) => (
      <li key={i}>
        <motion.span
          className={i === accentIndex ? 'is-accent' : ''}
          variants={bar}
          custom={delay + i * 0.06}
          style={{ width: `${w}%` }}
        />
      </li>
    ))}
  </motion.ul>
);

/** Architecture diagram of the hybrid retrieval pipeline (illustrative). */
const RetrievalVisual = () => (
  <div className="rv" aria-hidden="true">
    <div className="rv__head mono">
      <span>retrieval pipeline</span>
      <span className="rv__caret">› query</span>
    </div>

    <div className="rv__flow">
      <div className="rv__stage">
        <span className="rv__step mono">01 ingest</span>
        <div className="rv__card">
          <span className="rv__title">Documents</span>
          <span className="rv__meta mono">parse → chunk</span>
          <div className="rv__chunks">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="rv__stage rv__stage--split">
        <span className="rv__step mono">02 retrieve</span>
        <div className="rv__card">
          <span className="rv__title">BM25</span>
          <span className="rv__meta mono">sparse · keyword</span>
          <Bars widths={[92, 70, 58, 40]} delay={0.1} />
        </div>
        <div className="rv__card">
          <span className="rv__title">FAISS</span>
          <span className="rv__meta mono">dense · semantic</span>
          <Bars widths={[88, 80, 52, 46]} delay={0.2} />
        </div>
      </div>

      <div className="rv__stage">
        <span className="rv__step mono">03 fuse</span>
        <div className="rv__card">
          <span className="rv__title">Hybrid ranking</span>
          <span className="rv__meta mono">merge candidates</span>
          <Bars widths={[90, 84, 72, 64, 50, 38]} delay={0.35} />
        </div>
      </div>

      <div className="rv__stage">
        <span className="rv__step mono">04 rerank</span>
        <div className="rv__card rv__card--accent">
          <span className="rv__title">Cross-encoder</span>
          <span className="rv__meta mono">score (query, passage)</span>
          <Bars widths={[96, 74, 55]} accentIndex={0} delay={0.5} />
        </div>
      </div>

      <div className="rv__stage">
        <span className="rv__step mono">05 answer</span>
        <div className="rv__card">
          <span className="rv__title">Grounded answer</span>
          <span className="rv__meta mono">fastapi → react</span>
          <div className="rv__lines">
            <span />
            <span />
            <span />
            <span className="is-short" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default RetrievalVisual;

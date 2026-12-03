import React from 'react';
import { motion } from 'framer-motion';

const ROWS = [94, 81, 73, 62, 55];

/** Illustrative view of TF-IDF + cosine similarity ranking (top five). */
const MatchingVisual = () => (
  <div className="mv" aria-hidden="true">
    <div className="mv__col">
      <span className="mono mv__label">activity</span>
      <div className="mv__card">
        <span className="mv__title">NGO activity</span>
        <div className="mv__tags mono">
          <span>skills</span>
          <span>date</span>
          <span>location</span>
        </div>
      </div>
      <span className="mono mv__label">volunteers</span>
      <div className="mv__card">
        <span className="mv__title">Profiles</span>
        <div className="mv__tags mono">
          <span>skills</span>
          <span>availability</span>
          <span>location</span>
        </div>
      </div>
    </div>

    <div className="mv__op mono">
      <span>tf-idf</span>
      <span className="mv__arrow">→</span>
      <span>cosine</span>
    </div>

    <div className="mv__col mv__col--rank">
      <span className="mono mv__label">top_n = 5</span>
      <motion.ol className="mv__rank" initial="hidden" whileInView="show" viewport={{ once: true }}>
        {ROWS.map((w, i) => (
          <li key={i}>
            <span className="mono">#{i + 1}</span>
            <span className="mv__track">
              <motion.span
                className={i === 0 ? 'is-accent' : ''}
                style={{ width: `${w}%` }}
                variants={{
                  hidden: { scaleX: 0 },
                  show: { scaleX: 1, transition: { duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] } },
                }}
              />
            </span>
          </li>
        ))}
      </motion.ol>
    </div>
  </div>
);

export default MatchingVisual;

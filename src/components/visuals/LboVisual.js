import React from 'react';
import { motion } from 'framer-motion';

const FLOW = [
  ['Provider', 'Profile + documents'],
  ['Admin', 'Approve / reject'],
  ['Customer', 'Search & book'],
  ['Both', 'Live booking status'],
  ['Customer', 'Rate & review'],
];

const MODELS = ['User', 'Provider', 'Booking', 'Review', 'Category', 'CommunityPost'];

/** Role workflow and data model of the LBO marketplace (from the repository). */
const LboVisual = () => (
  <div className="lv" aria-hidden="true">
    <div className="lv__head mono">
      <span>com.lbo.app</span>
      <span>roles · customer / provider / admin</span>
    </div>

    <ol className="lv__flow">
      {FLOW.map(([role, action], i) => (
        <motion.li
          key={action}
          className={i === 1 ? 'is-accent' : ''}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 * i }}
        >
          <span className="lv__n mono">0{i + 1}</span>
          <span className="lv__role mono">{role}</span>
          <span className="lv__action">{action}</span>
        </motion.li>
      ))}
    </ol>

    <div className="lv__layers">
      <div className="lv__layer">
        <span className="mono">presentation</span>
        <span>Compose screens · ViewModels</span>
      </div>
      <div className="lv__layer">
        <span className="mono">domain</span>
        <span>Repository interfaces</span>
      </div>
      <div className="lv__layer">
        <span className="mono">data</span>
        <span>Firebase implementations · Hilt DI</span>
      </div>
    </div>

    <ul className="lv__models mono">
      {MODELS.map((m) => (
        <li key={m}>{m}</li>
      ))}
    </ul>
  </div>
);

export default LboVisual;

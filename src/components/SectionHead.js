import React from 'react';
import Reveal from './Reveal';

const SectionHead = ({ label, title, id, children }) => (
  <Reveal as="header" className="section-head">
    <p className="eyebrow eyebrow--dot section-head__label">{label}</p>
    <h2 id={id} className="h2">
      {title}
    </h2>
    {children && <p className="lead section-head__aside">{children}</p>}
  </Reveal>
);

export default SectionHead;

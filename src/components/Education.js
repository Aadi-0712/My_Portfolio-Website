import React from 'react';
import { certifications, education, recognition } from '../data/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import './Education.css';

const Education = () => (
  <section id="education" className="section education" aria-labelledby="education-title">
    <div className="container">
      <SectionHead label="Education & Certifications" id="education-title" title="Education & certifications." />

      <div className="edu__grid">
        {education.map((e, i) => (
          <Reveal as="article" key={e.degree} className="edu__card card" delay={i * 0.06}>
            <p className="edu__period">{e.period}</p>
            <h3 className="edu__degree">{e.degree}</h3>
            <p className="edu__inst">{e.institution}</p>
            {e.note && <p className="edu__note">{e.note}</p>}
            <p className="edu__score">{e.score}</p>
          </Reveal>
        ))}
      </div>

      <div className="edu__lists">
        <Reveal className="edu__list card">
          <h3 className="edu__list-title">Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.title}>
                <p className="edu__item-title">{c.title}</p>
                <p className="edu__item-meta">
                  {c.issuer}
                  {c.year && ` · ${c.year}`}
                </p>
                {c.link && (
                  <a className="link-underline edu__link" href={c.link.href} target="_blank" rel="noopener noreferrer">
                    {c.link.label} <span className="arrow arrow--diag" aria-hidden="true">↗</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="edu__list card" delay={0.06}>
          <h3 className="edu__list-title">Achievements</h3>
          <ul>
            {recognition.map((r) => (
              <li key={r.title}>
                <p className="edu__item-title">{r.title}</p>
                <p className="edu__item-meta">
                  {r.detail}
                  {r.year && ` · ${r.year}`}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Education;

import React from 'react';
import { experience } from '../data/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import './Experience.css';

const Experience = () => (
  <section id="experience" className="section experience" aria-labelledby="experience-title">
    <div className="container">
      <SectionHead label="Experience" id="experience-title" title="Where I've worked." />

      <ol className="xp">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} className="xp__item" delay={i * 0.06}>
            <span className={`xp__dot ${i === 0 ? 'is-latest' : ''}`} aria-hidden="true" />
            <article className="xp__card card">
              <header className="xp__head">
                <div>
                  <h3 className="xp__role">{job.role}</h3>
                  <p className="xp__company">{job.company}</p>
                </div>
                <p className="xp__period">{job.period}</p>
              </header>
              <ul className="xp__points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="xp__tech">
                <span className="xp__tech-label">Technologies</span>
                <ul className="tags">
                  {job.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;

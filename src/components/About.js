import React from 'react';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import './About.css';

const FACTS = [
  ['Role', 'Software Engineer'],
  ['Degree', 'B.Tech, Computer Science and Business Systems'],
  ['College', "KIT's College of Engineering, Kolhapur"],
  ['Graduation', '2026'],
  ['Location', 'India'],
];

const INTERESTS = ['Software engineering', 'Backend development', 'Full-stack development', 'AI-powered applications'];

const About = () => (
  <section id="about" className="section about" aria-labelledby="about-title">
    <div className="container">
      <SectionHead label="About Me" id="about-title" title="Practical software, from data model to interface." />

      <div className="about__grid">
        <Reveal className="about__intro">
          <p>
            I'm a 2026 Computer Science and Business Systems graduate from KIT's College of Engineering,
            Kolhapur.
          </p>
          <p>
            I've built Android apps with Kotlin and Flutter, full-stack web apps with React, Node.js and Flask,
            and a document Q&amp;A system using hybrid retrieval and reranking.
          </p>
          <p>I like turning real-world problems into reliable, well-structured software.</p>

          <h3 className="about__sub">Interested in</h3>
          <ul className="tags">
            {INTERESTS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="aside" className="about__facts card" delay={0.08} aria-label="Quick facts">
          <h3 className="about__facts-title">Quick facts</h3>
          <dl>
            {FACTS.map(([k, v]) => (
              <div key={k} className="about__fact">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;

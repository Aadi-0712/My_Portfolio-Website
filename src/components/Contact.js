import React from 'react';
import { profile } from '../data/content';
import Reveal from './Reveal';
import './Contact.css';

const Contact = () => {
  const channels = [
    { label: 'GitHub', value: '@Aadi-0712', href: profile.links.github, external: true },
    { label: 'LinkedIn', value: 'in/adityayerokar', href: profile.links.linkedin, external: true },
    { label: 'Resume', value: 'Download PDF', href: profile.resume, download: profile.resumeFileName },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__eyebrow">
          <span className="eyebrow eyebrow--dot">Contact</span>
        </Reveal>

        <Reveal as="h2" id="contact-title" className="display contact__title" delay={0.05}>
          Let's build something <span className="contact__accent">meaningful.</span>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__intro" delay={0.1}>
            <p className="lead">
              I'm interested in solving challenging engineering problems, creating useful products, and
              collaborating with talented people. The quickest way to reach me is email.
            </p>
            <div className="contact__ctas">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                Email me <span className="arrow arrow--right" aria-hidden="true">→</span>
              </a>
              <a
                className="btn"
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn <span className="arrow arrow--diag" aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <Reveal className="contact__primary" delay={0.15}>
            <span className="eyebrow">Email</span>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              <span className="contact__email-text">{profile.email}</span>
              <span className="arrow arrow--diag" aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <Reveal as="ul" className="contact__channels" delay={0.2}>
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...(c.download ? { download: c.download } : {})}
                className="contact__channel"
              >
                <span className="mono muted">{c.label}</span>
                <span className="contact__channel-value">
                  {c.value}
                  <span className={`arrow ${c.download ? 'arrow--down' : 'arrow--diag'}`} aria-hidden="true">
                    {c.download ? '↓' : '↗'}
                  </span>
                </span>
                {c.external && <span className="visually-hidden"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;

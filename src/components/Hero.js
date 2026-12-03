import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/content';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const Hero = () => (
  <section id="home" className="hero" aria-labelledby="hero-title">
    <div className="container hero__grid">
      <div className="hero__head">
        <motion.p className="hero__status" {...fadeUp(0)}>
          <span className="hero__pulse" aria-hidden="true" />
          Open to software engineering roles
        </motion.p>

        <motion.p className="hero__hello" {...fadeUp(0.05)}>
          Hello, I'm <strong>{profile.name}</strong>.
        </motion.p>

        <motion.h1 id="hero-title" className="display hero__title" {...fadeUp(0.1)}>
          Software Engineer building <span className="hero__accent">thoughtful</span> digital experiences.
        </motion.h1>
      </div>

      <motion.figure
        className="hero__photo"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      >
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__frame-back" aria-hidden="true" />
        <div className="hero__frame">
          <picture>
            <source
              type="image/webp"
              srcSet={`${profile.photo.webpSmall} 540w, ${profile.photo.webp} 900w`}
              sizes="(max-width: 767px) 80vw, 420px"
            />
            <img
              src={profile.photo.jpg}
              alt={profile.photo.alt}
              width="900"
              height="1125"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <motion.span
          className="hero__chip hero__chip--top"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
          aria-hidden="true"
        >
          <span className="hero__chip-dot" /> Software Engineer
        </motion.span>
        <motion.span
          className="hero__chip hero__chip--bottom"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
          aria-hidden="true"
        >
          Java · React · Kotlin · AI
        </motion.span>
      </motion.figure>

      <motion.div className="hero__body" {...fadeUp(0.2)}>
        <p className="hero__lead">
          2026 Computer Science and Business Systems graduate. I build full-stack web apps, Android apps and
          AI-powered retrieval systems — practical software that solves real problems.
        </p>

        <div className="hero__ctas">
          <a href="#projects" className="btn btn--primary">
            View My Projects <span className="arrow arrow--down" aria-hidden="true">↓</span>
          </a>
          <a href={profile.resume} download={profile.resumeFileName} className="btn">
            Download Resume <span className="arrow arrow--down" aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero__meta">
          <ul className="hero__links" aria-label="Profiles">
            <li>
              <a className="link-underline" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                GitHub <span className="arrow arrow--diag" aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className="link-underline" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span className="arrow arrow--diag" aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <div className="hero__stack">
            <span className="hero__stack-label">Core stack</span>
            <ul className="tags">
              {profile.coreStack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;

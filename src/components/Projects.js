import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projects } from '../data/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import ProjectVisual from './visuals/ProjectVisual';
import ProjectLinks from './ProjectLinks';
import CaseStudy from './CaseStudy';
import './Projects.css';

const ProjectCard = ({ project, featured, onOpen, delay }) => (
  <Reveal
    as="article"
    className={`pcard card ${featured ? 'pcard--featured' : ''}`}
    aria-labelledby={`p-${project.id}`}
    delay={delay}
  >
    <div className={`pcard__preview ${project.visual === 'image' ? 'pcard__preview--image' : ''}`}>
      <ProjectVisual project={project} />
    </div>

    <div className="pcard__body">
      <p className="pcard__category">
        <span className="pcard__num">{project.number}</span> {project.category}
      </p>
      <h3 id={`p-${project.id}`} className="pcard__name">
        {project.name}
      </h3>
      <p className="pcard__summary">{project.summary}</p>

      <div className="pcard__contrib">
        <span className="pcard__label">Key contribution</span>
        <p>{project.contribution}</p>
      </div>

      <ul className="tags pcard__stack" aria-label="Technology stack">
        {project.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <ProjectLinks project={project} onOpenCase={onOpen} />
    </div>
  </Reveal>
);

const Projects = () => {
  const [openId, setOpenId] = useState(null);
  const open = projects.find((p) => p.id === openId);
  const close = useCallback(() => setOpenId(null), []);
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead label="Featured Projects" id="projects-title" title="Things I've built.">
          AI retrieval, Android, Flutter and full-stack web. Each card shows the stack and my key
          contribution; "Case study" has the architecture and engineering decisions.
        </SectionHead>

        <ProjectCard project={featured} featured onOpen={() => setOpenId(featured.id)} />

        <div className="projects__grid">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setOpenId(p.id)} delay={(i % 2) * 0.08} />
          ))}
        </div>

        <Reveal className="projects__more">
          <a
            className="btn"
            href="https://github.com/Aadi-0712?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            See all repositories on GitHub <span className="arrow arrow--diag" aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>

      <AnimatePresence>{open && <CaseStudy key={open.id} project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
};

export default Projects;

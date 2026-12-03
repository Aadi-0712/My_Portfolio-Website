import React from 'react';

const ProjectLinks = ({ project, onOpenCase }) => {
  const { links = {}, caseStudy, name } = project;
  return (
    <div className="plinks">
      {caseStudy && onOpenCase && (
        <button type="button" className="btn btn--primary plinks__case" onClick={onOpenCase} aria-haspopup="dialog">
          Case study<span className="visually-hidden">: {name}</span>
          <span className="arrow arrow--right" aria-hidden="true">→</span>
        </button>
      )}
      {links.github && (
        <a className="btn" href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub<span className="visually-hidden">: {name} source code (opens in a new tab)</span>
          <span className="arrow arrow--diag" aria-hidden="true">↗</span>
        </a>
      )}
      {links.live && (
        <a className="btn" href={links.live} target="_blank" rel="noopener noreferrer">
          Live demo<span className="visually-hidden">: {name} (opens in a new tab)</span>
          <span className="arrow arrow--diag" aria-hidden="true">↗</span>
        </a>
      )}
      {links.download && (
        <a className="btn" href={links.download} rel="noopener noreferrer">
          Download APK<span className="visually-hidden">: {name}</span>
          <span className="arrow arrow--down" aria-hidden="true">↓</span>
        </a>
      )}
    </div>
  );
};

export default ProjectLinks;

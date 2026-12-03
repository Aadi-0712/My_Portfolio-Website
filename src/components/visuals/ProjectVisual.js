import React from 'react';
import RetrievalVisual from './RetrievalVisual';
import LboVisual from './LboVisual';
import MatchingVisual from './MatchingVisual';
import ApiVisual from './ApiVisual';
import './visuals.css';

const MAP = {
  retrieval: RetrievalVisual,
  lbo: LboVisual,
  matching: MatchingVisual,
  api: ApiVisual,
};

const ProjectVisual = ({ project }) => {
  if (project.visual === 'image' && project.image) {
    const { src, alt, width, height } = project.image;
    return (
      <img
        className="pv__img"
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    );
  }
  const Visual = MAP[project.visual];
  return Visual ? <Visual /> : null;
};

export default ProjectVisual;

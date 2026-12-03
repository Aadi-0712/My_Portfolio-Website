import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/content';
import SectionHead from './SectionHead';
import { staggerChild, staggerParent } from './Reveal';
import './Skills.css';

const Skills = () => (
  <section id="skills" className="section skills" aria-labelledby="skills-title">
    <div className="container">
      <SectionHead label="Skills" id="skills-title" title="Technical skills.">
        Technologies I've used in my projects and internships, grouped by area.
      </SectionHead>

      <motion.div
        className="skills__grid"
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      >
        {skills.map((g) => (
          <motion.div key={g.group} className="skills__group card" variants={staggerChild}>
            <h3 className="skills__title">{g.group}</h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s}>
                  {s}
                  {g.notes?.[s] && <span className="skills__note"> ({g.notes[s]})</span>}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;

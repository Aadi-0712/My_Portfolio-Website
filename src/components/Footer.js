import React from 'react';
import { profile } from '../data/content';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__name">
          <span className="footer__mark">{profile.initials}</span> {profile.name}
        </p>
        <p className="mono muted footer__copy">© {year} — Designed & built by {profile.name}</p>
        <ul className="footer__links mono">
          <li>
            <a className="link-underline" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="link-underline" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="link-underline" href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
        </ul>
        <a href="#home" className="footer__top mono">
          Back to top <span className="arrow" aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;

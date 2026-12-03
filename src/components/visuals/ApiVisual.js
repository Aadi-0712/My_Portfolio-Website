import React from 'react';

const ROUTES = [
  ['POST', '/api/auth/register'],
  ['POST', '/api/auth/login'],
  ['POST', '/api/admin/internships'],
  ['GET', '/api/admin/submissions'],
  ['POST', '/api/student/submit'],
  ['GET', '/api/student/submissions/:email'],
  ['PUT', '/api/student/update-status/:id'],
];

const MODELS = [
  ['User', ['email', 'password', 'role']],
  ['Internship', ['title', 'description']],
  ['Submission', ['studentId', 'internshipId', 'dateSubmitted']],
];

/** REST surface and Mongoose models of the internship tracker (from the repository). */
const ApiVisual = () => (
  <div className="av" aria-hidden="true">
    <div className="av__panel">
      <div className="av__bar mono">
        <span className="av__dots">
          <i />
          <i />
          <i />
        </span>
        express · routes
      </div>
      <ul className="av__routes mono">
        {ROUTES.map(([m, p]) => (
          <li key={p}>
            <span className={`av__m av__m--${m.toLowerCase()}`}>{m}</span>
            <span className="av__p">{p}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="av__models">
      {MODELS.map(([name, fields]) => (
        <div className="av__model mono" key={name}>
          <span className="av__name">{name}</span>
          {fields.map((f) => (
            <span key={f} className="av__field">
              {f}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default ApiVisual;

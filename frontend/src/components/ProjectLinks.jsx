import React from 'react';

const ProjectLinks = ({ project, className = '' }) => project.links.length > 0 && (
  <p className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
    {project.links.map((l) => (
      <a
        key={l.href}
        href={l.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${l.label}, ${project.title}`}
        className="link"
      >
        {l.label}
      </a>
    ))}
  </p>
);

export default ProjectLinks;

import React from 'react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { EMAIL, GITHUB, LINKEDIN } from '../links';

const LINKS = [
  { label: 'Email', href: `mailto:${EMAIL}`, Icon: FaEnvelope },
  { label: 'LinkedIn', href: LINKEDIN, Icon: FaLinkedin },
  { label: 'GitHub', href: GITHUB, Icon: FaGithub },
];

// -ml-2 lines the first logo up with the text above; the padding is tap area
const SocialLinks = ({ className = '' }) => (
  <ul className={`-ml-2 flex gap-3 text-[2rem] ${className}`}>
    {LINKS.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="block p-2 transition-opacity hover:opacity-65"
        >
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;

import React from 'react';
import { m } from 'framer-motion';

// Counts as in view a little above the bottom edge. The huge top margin also
// shows what was jumped past, such as after a menu click.
const IN_VIEW = { once: true, margin: '100000px 0px -10% 0px' };

// Content that fades in the first time it scrolls into view
const Reveal = ({ as = 'div', ...props }) => {
  const Tag = m[as];
  return (
    <Tag
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={IN_VIEW}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      {...props}
    />
  );
};

export default Reveal;

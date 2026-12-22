import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
  <header className="bg-brick">
    <nav aria-label="Main" className="wrap flex justify-center gap-8 py-5 font-semibold sm:gap-12">
      <Link to="/#about" className="py-1 underline-offset-4 hover:underline">About</Link>
      <Link to="/#projects" className="py-1 underline-offset-4 hover:underline">Projects</Link>
      <Link to="/#contact" className="py-1 underline-offset-4 hover:underline">Contact</Link>
    </nav>
  </header>
);

export default Header;

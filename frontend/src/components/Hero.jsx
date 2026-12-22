import React from 'react';
import NamePoster from './NamePoster';
import SocialLinks from './SocialLinks';

const ROLES = ['Software engineer', 'Backend engineer', 'Frontend engineer', 'Full-stack developer'];

const Hero = () => (
  <section id="top" className="-mt-px overflow-hidden bg-brick pt-4 pb-8 md:pt-0">
    <div className="wrap">
      <h1 className="text-navy">
        <span className="sr-only">Marcellinus Renditta Mardyanto</span>
        <NamePoster className="hidden md:block" width={1600} height={192} thickness={46} gap={18} />
        <NamePoster className="md:hidden" width={800} height={270} thickness={27} gap={13} />
      </h1>
    </div>

    {/* The first copy is the real list; the rest only keep the loop seamless */}
    <div className="ticker mt-6 text-3xl font-semibold text-navy sm:text-4xl">
      {[0, 1, 2, 3].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 gap-x-14 pr-14 sm:gap-x-20 sm:pr-20">
          {ROLES.map((role) => (
            <li key={role} className="whitespace-nowrap">{role}</li>
          ))}
        </ul>
      ))}
    </div>

    <div className="wrap mt-4 text-navy">
      <SocialLinks />
    </div>
  </section>
);

export default Hero;

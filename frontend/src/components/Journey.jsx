import React from 'react';
import Reveal from './Reveal';

// In the order it happened. Add `period: '2022 to 2026'` to a stop to show its dates.
const stops = [
  {
    title: 'Studied Informatics',
    place: 'Atma Jaya Yogyakarta University',
    points: [
      'Finished with a GPA of 3.76 out of 4.00.',
      'Built AquaTrack for my thesis: a web app for running a swimming club, from training schedules and attendance to payments, with React and Laravel.',
    ],
  },
  {
    title: 'Interned in local government',
    place: 'Dinas Komunikasi dan Informatika, Klaten',
    points: [
      'Built the whistleblowing website where people send complaints and suggestions to the Klaten government.',
      'Added sign-in and role-based access, using React and Laravel.',
    ],
  },
  {
    title: 'IT staff at a hospital',
    place: 'RSUD Bagas Waras, Klaten',
    current: true,
    points: [
      "Build the hospital's official website with Laravel and React.",
      'Make Flutter apps for the hospital.',
      'Keep SIMRS, the hospital information system, running.',
    ],
  },
];

// One stop on the path. Circles alternate between the two sides of a narrow
// column, and a single curve runs from each circle's centre to the next one's.
const Stop = ({ index, circle, line, title, aside, children }) => {
  const right = index % 2 === 1;
  return (
    <Reveal as="li" className={`relative flex gap-5 sm:gap-10 ${line ? 'pb-14 sm:pb-20' : ''}`}>
      <div aria-hidden="true" className="w-11 shrink-0 sm:w-28">
        {line && (
          <div className="absolute left-3 top-3.5 h-full w-5 text-brick sm:w-[88px]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="block h-full w-full overflow-visible">
              <path
                d={right ? 'M100 0C100 50 0 50 0 100' : 'M0 0C0 50 100 50 100 100'}
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={line === 'dotted' ? '0.1 10' : undefined}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        )}
        <span className={`relative z-10 mt-0.5 block h-6 w-6 rounded-full ${right ? 'ml-auto' : ''} ${circle}`} />
      </div>
      <div className="grid min-w-0 flex-1 gap-3 md:grid-cols-[2fr_3fr] md:gap-10">
        <div>
          <h4 className="text-2xl font-semibold leading-7">{title}</h4>
          {aside}
        </div>
        <div className="max-w-[34rem]">{children}</div>
      </div>
    </Reveal>
  );
};

const Journey = () => (
  <div>
    <Reveal as="h3" className="mb-10 text-3xl tracking-tight sm:mb-14 sm:text-4xl">How I got here</Reveal>
    <ol>
      {stops.map((stop, i) => (
        <Stop
          key={stop.title}
          index={i}
          circle={stop.current ? 'bg-navy' : 'bg-brick'}
          line={i === stops.length - 1 ? 'dotted' : 'solid'}
          title={stop.title}
          aside={
            <>
              <p className="mt-1 text-soft">
                {stop.place}
                {stop.period && <span className="block">{stop.period}</span>}
              </p>
              {stop.current && <p className="mt-1 font-semibold text-navy">Where I am now</p>}
            </>
          }
        >
          <ul className="space-y-2">
            {stop.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Stop>
      ))}
      <Stop index={stops.length} circle="border-[3px] border-brick bg-white" title="What comes next">
        <p>
          I'm open to new work. <a href="#contact" className="link">Get in touch</a>
        </p>
      </Stop>
    </ol>
  </div>
);

export default Journey;

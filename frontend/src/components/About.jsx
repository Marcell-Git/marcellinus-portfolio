import React from 'react';
import Reveal from './Reveal';
import balconyImg from '../assets/About.jpg';
import Journey from './Journey';

const skills = [
  { group: 'Languages', items: 'PHP, JavaScript, Go, Java, C, SQL' },
  { group: 'Frontend', items: 'React, Tailwind CSS, Bootstrap, HTML, CSS' },
  { group: 'Backend', items: 'Laravel, Node.js, REST APIs' },
  { group: 'Mobile', items: 'Flutter, .NET MAUI' },
  { group: 'Databases', items: 'MySQL, PostgreSQL' },
  { group: 'Tools', items: 'GitHub, Postman, Figma, XAMPP, cPanel' },
];

const About = () => (
  <section id="about" className="wrap py-16 md:py-28">
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <Reveal className="drift aspect-[4/5] rounded-lg">
        <img
          src={balconyImg}
          decoding="async"
          alt="Marcellinus leaning on a balcony railing, holding a graduation cap"
          width="1000"
          height="1500"
          className="h-full w-full object-cover object-[50%_65%]"
        />
      </Reveal>
      <Reveal className="max-w-[34rem]">
        <h2 className="text-4xl tracking-tight sm:text-5xl">About me</h2>
        <p className="mt-6 text-2xl leading-snug">
          I'm based in Yogyakarta and build websites and mobile apps, mostly with Laravel, React and
          Flutter.
        </p>
        <p className="mt-6">
          I work as IT staff at RSUD Bagas Waras, a hospital in Klaten. I build its websites and
          Flutter apps, and I keep SIMRS, the hospital information system, running.
        </p>
        <p className="mt-4">
          Before that I interned at Dinas Komunikasi dan Informatika Klaten, where I built a
          government website with sign-in and role-based access.
        </p>
      </Reveal>
    </div>

    <div className="mt-20 md:mt-32">
      <Journey />
    </div>

    <div className="mt-20 md:mt-32">
      <Reveal as="h3" className="text-3xl tracking-tight sm:text-4xl">Skills</Reveal>
      <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <Reveal key={s.group}>
            <dt className="font-semibold">{s.group}</dt>
            <dd className="text-soft">{s.items}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default About;

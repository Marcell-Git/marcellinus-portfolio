import React from 'react';
import Reveal from './Reveal';
import SocialLinks from './SocialLinks';
import { EMAIL } from '../links';

const Contact = () => (
  <section id="contact" className="bg-navy text-white">
    <div className="wrap py-20 md:py-28">
      <Reveal>
        <h2 className="text-4xl tracking-tight sm:text-5xl">Have a project or a job in mind?</h2>
        <p className="mt-4 max-w-[36rem]">
          I'm open to both. Send me an email, even if it's just a question.
        </p>
        <a href={`mailto:${EMAIL}`} className="link mt-8 inline-block text-xl font-semibold break-all sm:text-3xl">
          {EMAIL}
        </a>
        <SocialLinks className="mt-6" />
      </Reveal>
    </div>
  </section>
);

export default Contact;

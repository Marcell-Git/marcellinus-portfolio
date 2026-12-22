import React from 'react';
import Reveal from './Reveal';
import { Link } from 'react-router-dom';
import Thumbnail from './Thumbnail';
import ProjectLinks from './ProjectLinks';
import { projects, moreProjects } from '../projects';

const Projects = () => (
  <section id="projects" className="wrap pb-20 md:pb-28">
    <Reveal as="h2" className="mb-10 text-4xl tracking-tight sm:text-5xl">Projects</Reveal>

    <div className="grid gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-16">
      {projects.map((p, i) => (
        // Wide, narrow, then narrow, wide
        <Reveal as="article" key={p.slug} className={i % 4 === 0 || i % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5'}>
          <Link to={`/projects/${p.slug}`} className="group block">
            <Thumbnail project={p} className="h-[260px] sm:h-[380px] lg:h-[430px]" />
            <h3 className="mt-5 text-2xl decoration-2 underline-offset-4 group-hover:underline">{p.title}</h3>
            <p className="mt-1 text-soft">{p.short}</p>
          </Link>
        </Reveal>
      ))}
    </div>

    <div className="mt-20 grid gap-x-12 gap-y-12 md:mt-28 md:grid-cols-2">
      {moreProjects.map((p) => (
        <Reveal as="article" key={p.title} className="flex flex-col border-t-[3px] border-brick pt-5">
          <h3 className="text-xl">{p.title}</h3>
          <p className="mt-2">{p.desc}</p>
          <p className="mt-2 text-base text-soft">{p.tech}</p>
          <ProjectLinks project={p} className="mt-4 md:mt-auto md:pt-4" />
        </Reveal>
      ))}
    </div>
  </section>
);

export default Projects;

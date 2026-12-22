import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import Contact from '../components/Contact';
import ProjectLinks from '../components/ProjectLinks';
import Thumbnail from '../components/Thumbnail';
import { projects } from '../projects';

const ProjectPage = () => {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    document.title = `${project ? project.title : 'Project not found'}, Marcellinus Renditta Mardyanto`;
  }, [project]);

  if (!project) {
    return (
      <main className="wrap py-24">
        <h1 className="text-4xl tracking-tight">This project doesn't exist</h1>
        <p className="mt-4">
          <Link to="/#projects" className="link">See all projects</Link>
        </p>
      </main>
    );
  }

  const next = projects[(index + 1) % projects.length];
  const [first, ...rest] = project.screens;
  const facts = [
    ['Made for', project.madeFor],
    ['My role', project.role],
    ['Built with', project.tech],
  ];

  return (
    <main key={slug}>
      <article>
        {/* The colour stops halfway down the first screen */}
        <header
          className={project.dark ? 'text-white' : ''}
          style={{ background: `linear-gradient(${project.color}, ${project.color}) top / 100% calc(100% - clamp(80px, 18vw, 240px)) no-repeat` }}
        >
          <div className="wrap pt-10 md:pt-14">
            <Link to="/#projects" className="link">All projects</Link>
            <h1 className="mt-8 max-w-[18ch] text-4xl tracking-tight sm:text-6xl">{project.title}</h1>
            <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-14">
              <div>
                <p className="text-xl leading-relaxed">{project.desc}</p>
                <ProjectLinks project={project} className="mt-5" />
              </div>
              <dl className="space-y-3">
                {facts.map(([name, value]) => (
                  <div key={name} className="sm:grid sm:grid-cols-[7rem_1fr]">
                    <dt className="font-semibold">{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <img
              src={first.image}
              alt={`${project.title}: ${first.name}`}
              className="mt-10 w-full rounded-xl border border-line md:mt-14"
            />
          </div>
        </header>

        <div className="wrap pb-20 md:pb-28">
          <div className="mt-6 max-w-[36rem]">
            <h2 className="text-2xl">{first.name}</h2>
            <p className="mt-1">{first.text}</p>
          </div>

          {rest.map((s, i) => (
            <Reveal
              as="section"
              key={s.name}
              className={`mt-14 grid items-center gap-5 md:mt-24 md:gap-12 ${
                i % 2 === 0 ? 'md:grid-cols-[2fr_1fr]' : 'md:grid-cols-[1fr_2fr]'
              }`}
            >
              <img
                src={s.image}
                alt={`${project.title}: ${s.name}`}
                loading="lazy" decoding="async"
                className={`w-full rounded-xl border border-line ${i % 2 === 1 ? 'md:order-last' : ''}`}
              />
              <div>
                <h2 className="text-2xl">{s.name}</h2>
                <p className="mt-1">{s.text}</p>
              </div>
            </Reveal>
          ))}

          {project.phone && (
            <Reveal
              as="section"
              className={`mt-14 grid items-center gap-8 overflow-hidden rounded-2xl px-6 pt-10 sm:px-12 md:mt-24 md:grid-cols-2 md:pt-14 ${project.dark ? 'text-white' : ''}`}
              style={{ backgroundColor: project.color }}
            >
              <div className="md:pb-14">
                <h2 className="text-2xl sm:text-3xl">On a phone</h2>
                <p className="mt-2 max-w-[26rem]">{project.phoneText || 'The same pages rearrange themselves to fit a small screen.'}</p>
              </div>
              <div className="mx-auto h-[380px] w-[240px] sm:h-[460px] sm:w-[280px]">
                <img
                  src={project.phone}
                  alt={`${project.title} on a phone`}
                  loading="lazy" decoding="async"
                  className="w-full rounded-[2rem] border-[7px] border-[#131a28]"
                />
              </div>
            </Reveal>
          )}

          {project.note && <p className="mt-8 text-base text-soft">{project.note}</p>}

          <Reveal className="mt-20 md:mt-28">
            <Link to={`/projects/${next.slug}`} className="group grid items-center gap-6 border-t border-line pt-10 md:grid-cols-2 md:gap-14">
              <div>
                <p className="text-soft">Next project</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight decoration-2 underline-offset-4 group-hover:underline sm:text-4xl">
                  {next.title}
                </p>
              </div>
              <Thumbnail project={next} className="h-[230px] sm:h-[320px]" />
            </Link>
          </Reveal>
        </div>
      </article>
      <Contact />
    </main>
  );
};

export default ProjectPage;

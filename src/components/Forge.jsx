import { useState } from 'react';
import { Section, Reveal } from './ui.jsx';
import { biomeName, biomes, getProjectStackGroups, projectImage, projects } from '../data/projects.js';
import { profile, sections } from '../data/profile.js';
import { useWorld } from '../hooks/useTheme.js';

const meta = sections.find((s) => s.id === 'forge');
const featuredProjects = projects
  .filter((project) => project.flagship)
  // Put projects with a public preview first; preserve the curated order within each group.
  .sort((a, b) => Number(Boolean(b.live)) - Number(Boolean(a.live)));
const moreBuilds = projects.filter((project) => !project.flagship);
const COUNT_WORDS = { 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' };

export function ProjectCard({ project, onOpen, delay }) {
  const world = useWorld();
  const stackGroups = getProjectStackGroups(project.stack);
  const extra = project.stack.length - 3;
  return (
    <Reveal as="article" delay={delay} className={`card biome-${project.biome}`}>
      <div className="card-media">
        <img src={projectImage(project, world)} alt={`${project.name} project artwork`} width="320" height="180" loading="lazy" decoding="async" />
        <span className="biome-tag pixel">{biomeName(project.biome, world)}</span>
        <span className={`stage-tag pixel${project.live ? ' is-live' : ''}`}>
          {project.live ? `${project.stage} · ${project.liveLabel ?? 'Preview'}` : project.stage}
        </span>
      </div>
      <div className="card-body">
        <p className="card-kind pixel">{project.kind}</p>
        <h3 className="card-title pixel">{project.name}</h3>
        <p className="card-tagline">{project.tagline}</p>
        <p className="card-summary">{project.summary}</p>
        <ul className="badges" aria-label="Project highlights">
          {project.badges.slice(0, 2).map((b) => <li key={b}>{b}</li>)}
        </ul>
        <p className="card-kind pixel">STACK / {stackGroups.map((group) => group.title).join(' · ')}</p>
        <ul className="chips" aria-label={`Primary technologies grouped by ${stackGroups.map((group) => group.title).join(", ")}`}>
          {project.stack.slice(0, 3).map((t) => <li key={t}>{t}</li>)}
          {extra > 0 && <li className="chip-more">+{extra}</li>}
        </ul>
      </div>
      <div className="card-actions">
        <button type="button" className="btn btn-primary btn-sm pixel" onClick={() => onOpen(project.id)} aria-label={`Case study: ${project.name}`}>
          Case study
        </button>
        <a className="icon-btn icon-btn-sm" href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub (opens in a new tab)`}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.98 1.9 3.05 1.35.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
        </a>
        {!project.live && <span className="demo-soon pixel">{project.demoNote || 'No public demo'}</span>}
        {project.live && (
          <a className="icon-btn icon-btn-sm" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} ${project.liveLabel ?? 'project preview'} (opens in a new tab)`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M14 3h7v7M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default function Forge({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? featuredProjects : featuredProjects.filter((p) => p.biome === filter);
  const present = [...new Set(featuredProjects.map((p) => p.biome))];

  return (
    <Section id="forge" {...meta} title="Selected Projects" lead={`${COUNT_WORDS[featuredProjects.length] ?? featuredProjects.length} projects selected for depth and evidence—not an inventory of every experiment. Open a case study for my role, system design, key decisions and current boundaries.`}>
      <div className="filters" role="group" aria-label="Filter projects by engineering focus">
        {[['all', 'All projects'], ...present.map((b) => [b, biomes[b].note])].map(([id, name]) => (
          <button key={id} type="button" className={`filter pixel${filter === id ? ' is-on' : ''}`} aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {name}
          </button>
        ))}
      </div>
      <div className="cards" aria-live="polite">
        {shown.map((p, i) => (
          <ProjectCard key={p.id} project={p} onOpen={onOpen} delay={i * 70} />
        ))}
      </div>
      {moreBuilds.length > 0 && (
        <Reveal className="explored-more more-builds">
          <h3 className="pixel">More builds</h3>
          <ul>
            {moreBuilds.map((project) => (
              <li key={project.id} className="more-build">
                <h4>{project.name}</h4>
                <p>{project.tagline}</p>
                <button type="button" className="btn btn-secondary btn-sm pixel" onClick={() => onOpen(project.id)} aria-label={`Case study: ${project.name}`}>
                  Case study
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
      <Reveal className="explored-more">
        <p>Smaller experiments and work in progress live on GitHub. Only selected, evidence-backed case studies are shown here.</p>
        <a className="btn btn-secondary btn-sm pixel" href={profile.links.github + '?tab=repositories'} target="_blank" rel="noopener noreferrer">
          Browse all repositories<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className="btn btn-quiet btn-sm pixel" href="https://github.com/kaustubhdua/Portfolio-/blob/main/docs/PROJECT_TECHNOLOGY_AUDIT.md" target="_blank" rel="noopener noreferrer">
          Full technology audit<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Reveal>
    </Section>
  );
}

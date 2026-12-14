import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Icon from './Icon';
import { coverFor } from './covers';
import ProjectCard from './ProjectCard';
import { projects } from '../data/portfolio-data';

const categories = ['All', ...new Set(projects.flatMap((project) => project.category))];
const countFor = (label: string) => (label === 'All' ? projects.length : projects.filter((project) => project.category.includes(label)).length);
const initialProjectCount = 12;

function Projects(): React.JSX.Element {
  const [showAll, setShowAll] = useState(false);
  const [category, setCategory] = useState('All');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const preview = useRef<HTMLImageElement>(null);

  // Animate layout and filter changes with the View Transitions API where supported.
  function transition(update: () => void) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) return update();
    document.startViewTransition(() => flushSync(update));
  }

  function showPreview(image: string) {
    if (!preview.current || !image) return;
    preview.current.src = image;
    preview.current.dataset.visible = 'true';
  }

  function hidePreview() {
    if (preview.current) delete preview.current.dataset.visible;
  }
  const filtered = category === 'All' ? projects : projects.filter((project) => project.category.includes(category));
  const displayed = showAll || view === 'index' ? filtered : filtered.slice(0, initialProjectCount);

  return (
    <section id='projects' className='site-container section work-section'>
      <div className='work-heading'>
        <div>
          <p className='eyebrow'>01 / Portfolio</p>
          <h2 className='section-title'>Selected work</h2>
        </div>
        <div className='view-toggle' role='group' aria-label='Layout'>
          {(['grid', 'index'] as const).map((option) => (
            <button key={option} type='button' aria-pressed={view === option} onClick={() => transition(() => setView(option))}>
              <Icon name={option} /><span>{option === 'grid' ? 'Grid' : 'List'}</span>
            </button>
          ))}
        </div>
      </div>

      <div className='filters' role='group' aria-label='Filter projects by discipline'>
        {categories.map((label) => (
          <button
            key={label}
            type='button'
            aria-pressed={category === label}
            onClick={() => {
              if (category === label) return;
              transition(() => {
                setCategory(label);
                setShowAll(false);
              });
            }}
          >
            {label}<sup>{countFor(label)}</sup>
          </button>
        ))}
      </div>

      {view === 'grid' ? (
        <div className='project-grid' id='project-list'>
          {displayed.map((project, index) => (
            <ProjectCard key={project.id} project={project} eager={index < 3} />
          ))}
        </div>
      ) : (
        <ul
          className='project-index'
          id='project-list'
          onMouseMove={(event) => preview.current?.style.setProperty('translate', `${event.clientX}px ${event.clientY}px`)}
          onMouseLeave={hidePreview}
        >
          {displayed.map((project) => (
            <li key={project.id}>
              <a href={`/project/${project.slug}`} onMouseEnter={() => showPreview(coverFor(project))} onFocus={hidePreview}>
                <span className='index-title'>{project.title}</span>
                <span className='index-meta'>{[project.category].flat().join(' · ')}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <img ref={preview} className='index-preview' alt='' aria-hidden='true' />

      {view === 'grid' && filtered.length > initialProjectCount && (
        <button
          className='outline-button show-projects'
          type='button'
          aria-expanded={showAll}
          aria-controls='project-list'
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show fewer projects' : `View all ${filtered.length} projects`}
          <Icon angle={showAll ? -90 : 90} />
        </button>
      )}
    </section>
  );
}

export default Projects;

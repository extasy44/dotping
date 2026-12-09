import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/portfolio-data';

const categories = ['All', ...new Set(projects.flatMap((project) => project.category))];
const countFor = (label: string) => (label === 'All' ? projects.length : projects.filter((project) => project.category.includes(label)).length);
const initialProjectCount = 12;

function Projects(): React.JSX.Element {
  const [showAll, setShowAll] = useState(false);
  const [category, setCategory] = useState('All');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const filtered = category === 'All' ? projects : projects.filter((project) => project.category.includes(category));
  const displayed = showAll || view === 'index' ? filtered : filtered.slice(0, initialProjectCount);

  return (
    <section id='projects' className='site-container section work-section'>
      <div className='work-heading'>
        <h2 className='section-title'>Selected work</h2>
        <div className='view-toggle' role='group' aria-label='Layout'>
          {(['grid', 'index'] as const).map((option) => (
            <button key={option} type='button' aria-pressed={view === option} onClick={() => setView(option)}>
              {option === 'grid' ? 'Grid' : 'List'}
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
              setCategory(label);
              setShowAll(false);
            }}
          >
            {label}<sup>{countFor(label)}</sup>
          </button>
        ))}
      </div>

      {view === 'grid' ? (
        <div className='project-grid' id='project-list'>
          {displayed.map((project, index) => (
            <ProjectCard key={project.id} project={project} eager={index < 2} />
          ))}
        </div>
      ) : (
        <ul className='project-index' id='project-list'>
          {displayed.map((project) => (
            <li key={project.id}>
              <a href={`/project/${project.slug}`}>
                <span className='index-title'>{project.title}</span>
                <span className='index-meta'>{[project.category].flat().join(' · ')}</span>
                <span className='index-year'>{project.year}</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {view === 'grid' && filtered.length > initialProjectCount && (
        <button
          className='outline-button show-projects'
          type='button'
          aria-expanded={showAll}
          aria-controls='project-list'
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show fewer projects' : `View all ${filtered.length} projects`}
          <span aria-hidden='true'>{showAll ? '↑' : '↓'}</span>
        </button>
      )}
    </section>
  );
}

export default Projects;

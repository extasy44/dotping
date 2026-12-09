import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/portfolio-data';

const categories = ['All', ...new Set(projects.flatMap((project) => project.category))];
const initialProjectCount = 12;

function Projects(): React.JSX.Element {
  const [showAll, setShowAll] = useState(false);
  const [category, setCategory] = useState('All');
  const filtered = category === 'All' ? projects : projects.filter((project) => project.category.includes(category));
  const displayed = showAll ? filtered : filtered.slice(0, initialProjectCount);

  return (
    <section id='projects' className='site-container section work-section'>
      <div className='work-heading'>
        <h2 className='section-title'>Selected work</h2>
        <p className='work-count' role='status'>{filtered.length} projects</p>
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
            {label}
          </button>
        ))}
      </div>

      <div className='project-grid' id='project-list'>
        {displayed.map((project, index) => (
          <ProjectCard key={project.id} project={project} eager={index < 2} />
        ))}
      </div>

      {filtered.length > initialProjectCount && (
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

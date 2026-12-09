import type { Project } from '../types/portfolio.types';

interface ProjectCardProps {
  project: Project;
  eager?: boolean;
}

function ProjectCard({ project, eager = false }: ProjectCardProps): React.JSX.Element {
  const categories = [project.category].flat().join(' · ');

  return (
    <article className='project-card'>
      <a href={`/project/${project.slug}`} className='project-link' aria-labelledby={`title-${project.slug}`}>
        <div className='project-cover'>
          {project.imageUrl ? (
            <img src={project.imageUrl} alt='' loading={eager ? 'eager' : 'lazy'} decoding='async' />
          ) : (
            <span>Image coming soon</span>
          )}
        </div>

        <div className='project-caption'>
          <div>
            <h3 id={`title-${project.slug}`}>{project.title}</h3>
            <p>{categories}</p>
          </div>
          <span className='project-arrow' aria-hidden='true'>↗</span>
        </div>
      </a>
    </article>
  );
}

export default ProjectCard;

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { coverFor } from './covers';
import type { Project } from '../types/portfolio.types';

interface ProjectCardProps {
  project: Project;
  eager?: boolean;
}

function ProjectCard({ project, eager = false }: ProjectCardProps): React.JSX.Element {
  const categories = [project.category].flat().join(' · ');

  const [preview, setPreview] = useState<'hover' | 'manual' | null>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  function startHoverPreview(event: React.PointerEvent) {
    if (!project.youtubeVideoId || preview || event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setPreview('hover'), 350);
  }

  function stopHoverPreview() {
    window.clearTimeout(hoverTimer.current);
    setPreview((current) => current === 'hover' ? null : current);
  }

  function togglePreview() {
    window.clearTimeout(hoverTimer.current);
    setPreview((current) => current === 'manual' ? null : 'manual');
  }

  return (
    <article className='project-card' onPointerLeave={stopHoverPreview}>
      <a href={`/project/${project.slug}`} className='project-link' aria-labelledby={`title-${project.slug}`}>
        <div className='project-cover' onPointerEnter={startHoverPreview}>
          {project.imageUrl ? (
            <img src={coverFor(project)} alt='' loading={eager ? 'eager' : 'lazy'} decoding='async' style={{ viewTransitionName: `cover-${project.slug}` }} />
          ) : (
            <span>Image coming soon</span>
          )}
        </div>

        <div className='project-caption'>
          <h3 id={`title-${project.slug}`}>{project.title}<Icon angle={-45} /></h3>
          <p>{categories}</p>
        </div>
      </a>

      {project.youtubeVideoId && (
        <div className='project-preview'>
          {preview && (
            <iframe
              key={preview}
              className={preview === 'hover' ? 'project-preview-hover' : undefined}
              src={`https://www.youtube-nocookie.com/embed/${project.youtubeVideoId}?autoplay=1&mute=1&playsinline=1&controls=${preview === 'manual' ? '1' : '0'}`}
              title={`${project.title} video preview`}
              tabIndex={preview === 'hover' ? -1 : undefined}
              aria-hidden={preview === 'hover' || undefined}
              allow='autoplay; encrypted-media; picture-in-picture'
              allowFullScreen={preview === 'manual'}
              referrerPolicy='strict-origin-when-cross-origin'
            />
          )}
          <button
            type='button'
            className='project-preview-button'
            aria-label={`${preview === 'manual' ? 'Close' : 'Play'} video preview for ${project.title}`}
            aria-pressed={preview === 'manual'}
            onClick={togglePreview}
          >
            <Icon name={preview === 'manual' ? 'close' : 'play'} />
            {preview === 'manual' ? 'Close preview' : 'Preview'}
          </button>
        </div>
      )}
    </article>
  );
}

export default ProjectCard;

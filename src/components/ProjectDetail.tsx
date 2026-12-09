import { useRef, useState } from 'react';
import type { Project } from '../types/portfolio.types';
import { projects } from '../data/portfolio-data';

interface ProjectDetailProps {
  project: Project;
}

function ProjectDetail({ project }: ProjectDetailProps): React.JSX.Element {
  const images = [...new Set([project.imageUrl, ...project.images].filter((image) => image.trim()))];
  const [lead, ...rest] = images;
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const position = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(position + 1) % projects.length];
  const facts = [
    ['Client', project.client],
    ['Role', project.role],
    ['Disciplines', [project.category].flat().join(', ')],
    ['Duration', project.duration],
    ['Tools', project.tools.join(', ')],
  ].filter(([, value]) => value.trim());
  const process = [
    ['Challenge', project.challenges],
    ['Approach', project.solutions],
    ['Outcome', project.results],
  ].filter(([, value]) => value.trim());

  function openViewer(index: number) {
    setViewerIndex(index);
    viewer.current?.showModal();
  }

  function step(index: number | null, direction: number) {
    return ((index ?? 0) + direction + images.length) % images.length;
  }

  function imageLabel(index: number) {
    return `${project.title}, image ${index + 1} of ${images.length}`;
  }

  return (
    <article className='case-study'>
      <div className='site-container'>
        <header className='case-heading'>
          <a className='text-link back-link' href='/#projects'><span aria-hidden='true'>←</span> All work</a>
          <h1>{project.title}</h1>
          <p className='case-description'>{project.description}</p>
          {facts.length > 0 && (
            <dl className='case-facts'>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          )}
        </header>

        {lead && (
          <button className='case-image case-lead image-button' type='button' onClick={() => openViewer(0)} aria-label={`Enlarge ${imageLabel(0)}`}>
            <img src={lead} alt={imageLabel(0)} decoding='async' style={{ viewTransitionName: `cover-${project.slug}` }} />
            <span className='expand-icon' aria-hidden='true'>↗</span>
          </button>
        )}

        {(project.longDescription || process.length > 0) && (
          <section className='section case-overview' aria-labelledby='overview-title'>
            <h2 id='overview-title' className='case-label'>Overview</h2>
            <div className='case-overview-body'>
              {project.longDescription && <p className='case-lede'>{project.longDescription}</p>}
              {process.length > 0 && (
                <div className='case-process'>
                  {process.map(([label, text]) => (
                    <div key={label}><h3>{label}</h3><p>{text}</p></div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {rest.length > 0 && (
          <section className='case-images' aria-label='Project images'>
            {rest.map((image, i) => {
              const index = i + 1;
              const wide = i % 3 === 0 || (i % 3 === 1 && i === rest.length - 1);
              return (
                <button
                  key={image}
                  className={`case-image image-button${wide ? ' is-wide' : ''}`}
                  type='button'
                  onClick={() => openViewer(index)}
                  aria-label={`Enlarge ${imageLabel(index)}`}
                >
                  <img src={image} alt={imageLabel(index)} loading='lazy' decoding='async' />
                  <span className='expand-icon' aria-hidden='true'>↗</span>
                </button>
              );
            })}
          </section>
        )}

        {project.youtubeVideoId && (
          <section className='section case-video' aria-labelledby='video-title'>
            <h2 id='video-title' className='case-label'>Film</h2>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${project.youtubeVideoId}`}
              title={`${project.title} project video`}
              loading='lazy'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              allowFullScreen
              referrerPolicy='strict-origin-when-cross-origin'
            />
          </section>
        )}
      </div>

      {images.length > 0 && (
        <dialog
          ref={viewer}
          className='image-viewer'
          aria-label='Project image viewer'
          onClose={() => setViewerIndex(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              setViewerIndex((index) => step(index, event.key === 'ArrowLeft' ? -1 : 1));
            }
          }}
        >
          <div className='viewer-toolbar'>
            <p aria-live='polite'>{(viewerIndex ?? 0) + 1} / {images.length}</p>
            <button className='outline-button' type='button' autoFocus onClick={() => viewer.current?.close()}>Close <span aria-hidden='true'>×</span></button>
          </div>
          {viewerIndex !== null && <img key={viewerIndex} src={images[viewerIndex]} alt={imageLabel(viewerIndex)} />}
          {images.length > 1 && (
            <div className='arrow-buttons viewer-arrows'>
              <button type='button' aria-label='Previous image' onClick={() => setViewerIndex((index) => step(index, -1))}>←</button>
              <button type='button' aria-label='Next image' onClick={() => setViewerIndex((index) => step(index, 1))}>→</button>
            </div>
          )}
        </dialog>
      )}

      {nextProject && nextProject.id !== project.id && (
        <a className='next-project' href={`/project/${nextProject.slug}`}>
          <span className='site-container next-project-inner'>
            <span className='next-project-text'>
              <span className='case-label'>Next project</span>
              <span className='next-project-title'>{nextProject.title} <span aria-hidden='true'>→</span></span>
            </span>
            {nextProject.imageUrl && (
              <img src={nextProject.imageUrl} alt='' loading='lazy' decoding='async' style={{ viewTransitionName: `cover-${nextProject.slug}` }} />
            )}
          </span>
        </a>
      )}
    </article>
  );
}

export default ProjectDetail;

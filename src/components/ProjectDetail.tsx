import { useRef, useState } from 'react';
import type { Project } from '../types/portfolio.types';
import { getRelatedProjects } from '../data/portfolio-data';
import ProjectCard from './ProjectCard';

interface ProjectDetailProps {
  project: Project;
}

function ProjectDetail({ project }: ProjectDetailProps): React.JSX.Element {
  const images = [...new Set([project.imageUrl, ...project.images].filter((image) => image.trim()))];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const activeViewerIndex = viewerIndex ?? 0;
  const viewer = useRef<HTMLDialogElement>(null);
  const categories = [project.category].flat().join(' · ');
  const relatedProjects = getRelatedProjects(project.id, 3);
  const facts = [
    ['Client', project.client],
    ['Role', project.role],
    ['Duration', project.duration],
    ['Tools', project.tools.join(', ')],
  ].filter(([, value]) => value.trim());

  function openViewer(index: number) {
    setViewerIndex(index);
    viewer.current?.showModal();
  }

  function nextIndex(index: number, step: number) {
    return (index + step + images.length) % images.length;
  }

  function imageLabel(index: number) {
    return `${project.title}, image ${index + 1} of ${images.length}`;
  }

  return (
    <article className='site-container case-study'>
      <header className='case-heading'>
        <a className='text-link' href='/#projects'><span aria-hidden='true'>←</span> All work</a>
        <p className='eyebrow'>{categories}</p>
        <h1>{project.title}</h1>
        <p className='case-description'>{project.description}</p>
      </header>

      {images.length > 1 && (
        <section className='case-gallery' aria-label='Project images'>
          <button className='gallery-preview image-button' type='button' onClick={() => openViewer(selectedIndex)} aria-label='Enlarge selected image'>
            <img src={images[selectedIndex]} alt={imageLabel(selectedIndex)} decoding='async' />
            <span className='expand-icon' aria-hidden='true'>↗</span>
          </button>
          <div className='gallery-controls'>
            <div className='thumbnails' role='group' aria-label='Choose a gallery image'>
              {images.map((image, index) => (
                <button key={image} type='button' aria-pressed={selectedIndex === index} aria-label={`Show image ${index + 1}`} onClick={() => setSelectedIndex(index)}>
                  <img src={image} alt='' loading='lazy' decoding='async' />
                </button>
              ))}
            </div>
            <p className='work-count gallery-count' aria-live='polite'>{selectedIndex + 1} / {images.length}</p>
            <div className='arrow-buttons'>
              <button type='button' aria-label='Previous gallery image' onClick={() => setSelectedIndex((index) => nextIndex(index, -1))}>←</button>
              <button type='button' aria-label='Next gallery image' onClick={() => setSelectedIndex((index) => nextIndex(index, 1))}>→</button>
            </div>
          </div>
        </section>
      )}

      {images.length === 1 && (
        <button className='case-cover image-button' type='button' onClick={() => openViewer(0)} aria-label='Enlarge project cover'>
          <img src={images[0]} alt={project.title} decoding='async' />
          <span className='expand-icon' aria-hidden='true'>↗</span>
        </button>
      )}

      <section className='section case-overview' aria-labelledby='overview-title'>
        <div>
          <h2 id='overview-title' className='section-title'>Overview</h2>
          <p className='body-copy'>{project.longDescription}</p>
        </div>

        <dl className='case-facts'>
          {facts.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>

        {(project.challenges || project.solutions || project.results) && (
          <div className='case-process'>
            {project.challenges && <div><h3>Challenge</h3><p>{project.challenges}</p></div>}
            {project.solutions && <div><h3>Approach</h3><p>{project.solutions}</p></div>}
            {project.results && <div><h3>Outcome</h3><p>{project.results}</p></div>}
          </div>
        )}
      </section>

      {project.youtubeVideoId && (
        <section className='section case-video' aria-labelledby='video-title'>
          <h2 id='video-title' className='section-title'>Project video</h2>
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
              setViewerIndex((index) => nextIndex(index ?? 0, event.key === 'ArrowLeft' ? -1 : 1));
            }
          }}
        >
          <div className='viewer-toolbar'>
            <p aria-live='polite'>{activeViewerIndex + 1} / {images.length}</p>
            <button className='outline-button' type='button' autoFocus onClick={() => viewer.current?.close()}>Close <span aria-hidden='true'>×</span></button>
          </div>
          {viewerIndex !== null && <img src={images[viewerIndex]} alt={imageLabel(viewerIndex)} />}
          {images.length > 1 && (
            <div className='arrow-buttons viewer-arrows'>
              <button type='button' aria-label='Previous image' onClick={() => setViewerIndex((index) => nextIndex(index ?? 0, -1))}>←</button>
              <button type='button' aria-label='Next image' onClick={() => setViewerIndex((index) => nextIndex(index ?? 0, 1))}>→</button>
            </div>
          )}
        </dialog>
      )}

      {relatedProjects.length > 0 && (
        <section className='section more-work' aria-labelledby='more-work-title'>
          <div className='work-heading'>
            <h2 id='more-work-title' className='section-title'>More work</h2>
            <a className='text-link' href='/#projects'>All projects <span aria-hidden='true'>↗</span></a>
          </div>
          <div className='project-grid'>
            {relatedProjects.map((relatedProject) => <ProjectCard key={relatedProject.id} project={relatedProject} />)}
          </div>
        </section>
      )}
    </article>
  );
}

export default ProjectDetail;

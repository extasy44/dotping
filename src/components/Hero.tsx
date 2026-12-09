import { useRef, useState } from 'react';
import { contactInfo, projects } from '../data/portfolio-data';

// Pinned projects lead the banner; the remaining slots fill with the newest projects by year.
const pinnedSlugs = ['yarra-and-co', 'property-council-australia'];
const hiddenSlugs = ['the-mall25'];
const pinned = pinnedSlugs.flatMap((slug) => projects.find((project) => project.slug === slug) ?? []);
const newest = projects
  .filter((project) => project.imageUrl && project.year && !pinnedSlugs.includes(project.slug) && !hiddenSlugs.includes(project.slug))
  .sort((a, b) => Number(b.year) - Number(a.year));
const featured = [...pinned, ...newest].slice(0, 4);
const clients = ['Property Council of Australia', 'Yarra & Co', 'Fischer Plastic Products', 'SlumberCare Bedding', 'First National Real Estate', 'SP Jain', 'MWorld'];

function Hero(): React.JSX.Element {
  const reel = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  function updateActive() {
    const track = reel.current;
    if (!track || track.scrollWidth <= track.clientWidth) return;

    const first = track.firstElementChild;
    if (!first) return;
    const start = first.getBoundingClientRect().left;
    let closest = 0;
    let distance = Infinity;

    Array.from(track.children).forEach((item, index) => {
      const offset = item.getBoundingClientRect().left - start;
      const snap = Math.min(offset, track.scrollWidth - track.clientWidth);
      const delta = Math.abs(track.scrollLeft - snap);
      if (delta < distance) {
        closest = index;
        distance = delta;
      }
    });

    setActive(closest);
  }

  function moveReel(step: number) {
    const track = reel.current;
    const target = track?.children[active + step];
    if (!track || !target || !track.firstElementChild) return;
    const left = target.getBoundingClientRect().left - track.firstElementChild.getBoundingClientRect().left;
    track.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return (
    <section id='hero' className='site-container hero'>
      <div className='hero-top'>
        <h1>Thoughtful design, driven by digital logic and craft.</h1>
        <div className='hero-intro'>
          <p>Grounded in web fundamentals, digital marketing principles, and strong visual craft, I cut through the noise to deliver rational, purposeful outcomes across brand, digital, and physical spaces.</p>
          <p className='hero-status'>{contactInfo.location} · {contactInfo.availability}</p>
          <div className='hero-links'>
            <a className='text-link' href='#projects'>View selected work <span aria-hidden='true'>↓</span></a>
            <a className='text-link' href={`mailto:${contactInfo.email}`}>Get in touch <span aria-hidden='true'>↗</span></a>
          </div>
        </div>
      </div>

      <ul id='featured-projects' className='hero-reel' aria-label='Featured projects' ref={reel} onScroll={updateActive}>
        {featured.map((project, index) => (
          <li key={project.id} style={{ '--i': index } as React.CSSProperties}>
            <a href={`/project/${project.slug}`}>
              <span className='hero-reel-media'>
                <img src={project.imageUrl} alt='' loading={index < 2 ? 'eager' : 'lazy'} decoding='async' />
                <span className='hero-reel-arrow' aria-hidden='true'>↗</span>
              </span>
              <span className='hero-reel-caption'>
                <span>{project.title}</span>
                <span>{[project.category].flat()[0]}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {featured.length > 1 && (
        <div className='hero-reel-controls' role='group' aria-label='Browse featured projects'>
          <span aria-live='polite'>{active + 1} / {featured.length}</span>
          <div className='arrow-buttons'>
            <button type='button' aria-label='Previous featured project' aria-controls='featured-projects' aria-disabled={active === 0} onClick={() => moveReel(-1)}>←</button>
            <button type='button' aria-label='Next featured project' aria-controls='featured-projects' aria-disabled={active === featured.length - 1} onClick={() => moveReel(1)}>→</button>
          </div>
        </div>
      )}

      <p className='hero-clients'>
        <span>Selected clients</span>
        {clients.join(', ')}
      </p>
    </section>
  );
}

export default Hero;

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
  return (
    <section id='hero' className='site-container hero'>
      <div className='hero-top'>
        <h1>Jiyun Bang</h1>
        <div className='hero-intro'>
          <p>Senior brand and digital designer with 12+ years across identity, websites, packaging and print.</p>
          <p className='hero-status'>{contactInfo.location} · {contactInfo.availability}</p>
          <div className='hero-links'>
            <a className='text-link' href='#projects'>View selected work <span aria-hidden='true'>↓</span></a>
            <a className='text-link' href={`mailto:${contactInfo.email}`}>Email Jiyun <span aria-hidden='true'>↗</span></a>
          </div>
        </div>
      </div>

      <ul className='hero-reel' aria-label='Featured projects'>
        {featured.map((project, index) => (
          <li key={project.id} style={{ '--i': index } as React.CSSProperties}>
            <a href={`/project/${project.slug}`}>
              <img src={project.imageUrl} alt='' loading={index < 2 ? 'eager' : 'lazy'} decoding='async' />
              <span className='hero-reel-caption'>
                <span>{project.title}</span>
                <span>{[project.category].flat()[0]}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className='hero-clients'>
        <span>Selected clients</span>
        {clients.join(', ')}
      </p>
    </section>
  );
}

export default Hero;

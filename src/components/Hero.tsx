import { contactInfo, getProjectBySlug } from '../data/portfolio-data';

const featuredSlugs = ['shaina', 'mworld-publication', 'the-mall25', 'top5floors'];
const featured = featuredSlugs.flatMap((slug) => getProjectBySlug(slug) ?? []).filter((project) => project.imageUrl);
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
          <li key={project.id}>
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

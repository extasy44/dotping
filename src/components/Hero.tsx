import { useState } from 'react';
import { contactInfo, getProjectBySlug } from '../data/portfolio-data';
import { coverFor } from './covers';
import Icon from './Icon';

const featured = ['yarra-and-co', 'uppercup-website-design', 'shaina', 'fischer-storage-range-catalogue']
  .map(getProjectBySlug).filter(project => project !== undefined);
const clients = ['Property Council of Australia', 'Yarra & Co', 'Fischer Plastic Products', 'SlumberCare Bedding', 'First National Real Estate', 'SP Jain', 'MWorld'];
const number = (value: number) => String(value).padStart(2, '0');

function FeaturedWork() {
  const [index, setIndex] = useState(0);
  const project = featured[index];
  const step = (by: number) => setIndex(current => (current + by + featured.length) % featured.length);
  return (
    <section className='feature' aria-label='Featured work' aria-roledescription='carousel'>
      <a className='feature-art' href={`/project/${project.slug}`} aria-label={`View ${project.title}`}>
        <img key={project.slug} src={coverFor(project)} alt='' fetchPriority='high' />
        <span><Icon angle={-45} /></span>
      </a>
      <div className='feature-bar'>
        <p aria-live='polite' aria-atomic='true'>
          <span className='counter'><b>{number(index + 1)}</b> / {number(featured.length)}</span>
          <a href={`/project/${project.slug}`}>{project.title}</a>
        </p>
        <div className='arrow-buttons'>
          <button type='button' onClick={() => step(-1)} aria-label='Previous project'><Icon angle={180} /></button>
          <button type='button' onClick={() => step(1)} aria-label='Next project'><Icon /></button>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <section id='hero' className='site-container hero'>
      <div className='hero-top'>
        <div className='hero-intro'>
          <p className='eyebrow status'>{contactInfo.availability}</p>
          <h1>Rational design,<br />driven by purpose<br />and <em>craft.</em></h1>
          <p className='body-copy'>I’m Jiyun Bang, a Melbourne-based senior designer with over 12 years of experience in brand identity, UI/UX and print.</p>
          <a className='work-link' href='#projects'>View selected work <Icon angle={90} /></a>
        </div>
        <FeaturedWork />
      </div>
      <div className='hero-clients'>
        <p className='eyebrow'>Selected clients</p>
        <ul>{clients.map(client => <li key={client}>{client}</li>)}</ul>
      </div>
    </section>
  );
}

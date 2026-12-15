import { contactInfo } from '../data/portfolio-data';
import Icon from './Icon';

const clients = ['Property Council of Australia', 'Yarra & Co', 'Fischer Plastic Products', 'SlumberCare Bedding', 'First National Real Estate', 'SP Jain', 'MWorld'];

export default function Hero() {
  return (
    <section id='hero' className='site-container hero'>
      <div className='hero-top'>
        <div className='hero-intro'>
          <h1>Rational design, driven by purpose and craft.</h1>
          <p className='body-copy'>Focusing on the core spirit of design, I strip away the unnecessary to solve problems with clarity and logic—bridging brand identity, UI/UX, and print.</p>
          <p className='hero-status'>{contactInfo.location} · {contactInfo.availability}</p>
          <div className='hero-links'>
            <a className='text-link' href='#projects'>View selected work <Icon angle={90} /></a>
            <a className='text-link' href={`mailto:${contactInfo.email}`}>Get in touch <Icon angle={-45} /></a>
          </div>
        </div>
      </div>
      <div className='hero-clients'>
        <p className='eyebrow'>Selected clients</p>
        <ul>{clients.map(client => <li key={client}>{client}</li>)}</ul>
      </div>
    </section>
  );
}

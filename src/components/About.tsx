import { skills } from '../data/portfolio-data';

function About(): React.JSX.Element {
  return (
    <section id='about' className='section about-section'>
      <div className='site-container about-layout'>
        <img src='/images/designer-desk.png' alt='Designer’s desk' loading='lazy' decoding='async' />

        <div>
          <p className='eyebrow'>02 / Profile</p>
        <h2 className='section-title'>About Jiyun</h2>
          <div className='body-copy'>
            <p>I’m a senior designer with over 12 years of experience across brand identity, UX/UI and print. I work with clients ranging from startups to established organisations.</p>
            <p>My projects span strategy and execution, from defining a visual identity to applying it across websites, packaging and signage.</p>
          </div>
          <ul className='skill-list' aria-label='Design disciplines'>
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;

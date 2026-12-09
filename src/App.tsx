import { useEffect } from 'react';
import { Navigation, Hero, Projects, About, Contact, Footer, ProjectDetail } from './components';
import { getProjectBySlug } from './data/portfolio-data';

function App(): React.JSX.Element {
  const projectSlug = window.location.pathname.match(/^\/project\/([^/]+)\/?$/)?.[1];
  const project = projectSlug ? getProjectBySlug(projectSlug) : undefined;

  useEffect(() => {
    if (!projectSlug && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
  }, [projectSlug]);

  return (
    <>
      <a className='skip-link' href='#main'>Skip to content</a>
      <Navigation currentPage={projectSlug ? 'project' : 'home'} />

      <main id='main' tabIndex={-1}>
        {project ? (
          <ProjectDetail project={project} />
        ) : projectSlug ? (
          <div className='site-container section'>
            <h1 className='section-title'>Project not found</h1>
            <a className='text-link' href='/#projects'>Back to work <span aria-hidden='true'>↗</span></a>
          </div>
        ) : (
          <>
            <Hero />
            <Projects />
            <About />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;

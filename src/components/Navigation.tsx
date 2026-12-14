import { navigationItems } from '../data/portfolio-data';
import { useActiveSection } from '../hooks/useActiveSection';
import Icon from './Icon';
import { useEffect, useState } from 'react';

const localTime = new Intl.DateTimeFormat('en-AU', {
  timeZone: 'Australia/Melbourne', hour: '2-digit', minute: '2-digit',
});

function MelbourneClock() {
  const [time, setTime] = useState(() => localTime.format(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format(new Date())), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className='local-time'><Icon name='globe' /> Melbourne, AU <span>{time}</span></span>;
}

interface NavigationProps {
  currentPage: 'home' | 'project';
}

function Navigation({ currentPage }: NavigationProps): React.JSX.Element {
  const [activeSection] = useActiveSection();
  const isHome = currentPage === 'home';

  return (
    <header className='site-header'>
      <div className='site-container header-inner'>
        <a className='wordmark' href={isHome ? '#hero' : '/'} aria-label='Jiyun Bang, home'>
          <img src='/images/jiyun-bang-mark.svg' width='30' height='30' alt='' />
          <span>Jiyun Bang</span>
        </a>

        <MelbourneClock />
        <nav aria-label='Main navigation'>
          {navigationItems.filter(({ id }) => id !== 'hero').map(({ id, label }) => (
            <a
              key={id}
              className={id === 'contact' ? 'primary' : undefined}
              href={`${isHome ? '' : '/'}#${id}`}
              aria-current={isHome && activeSection === id ? 'location' : undefined}
            >
              {id === 'contact' ? <>Contact <Icon angle={-45} /></> : label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navigation;

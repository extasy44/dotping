import { navigationItems } from '../data/portfolio-data';
import { useActiveSection } from '../hooks/useActiveSection';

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

        <nav aria-label='Main navigation'>
          {navigationItems.filter(({ id }) => id !== 'hero').map(({ id, label }) => (
            <a
              key={id}
              href={`${isHome ? '' : '/'}#${id}`}
              aria-current={isHome && activeSection === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navigation;

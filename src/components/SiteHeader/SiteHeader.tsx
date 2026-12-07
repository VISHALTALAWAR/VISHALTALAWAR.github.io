import { profile } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';
import styles from './SiteHeader.module.css';

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
] as const;

function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className={styles.header}>
      <a
        href="#top"
        className={styles.logo}
        aria-label={`${profile.firstName} ${profile.lastName}, back to top`}
      >
        <span className={styles.dot} aria-hidden="true" />
        {profile.monogram}
      </a>

      <nav className={styles.nav} aria-label="Main">
        <ul className={styles.links}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={styles.link}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.end}>
        <a href="#contact" className={styles.link}>
          Contact <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className={styles.toggle}
          onClick={toggleTheme}
          aria-pressed={isDark}
          aria-label="Dark theme"
        >
          <span className={styles.toggleThumb} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export default SiteHeader;
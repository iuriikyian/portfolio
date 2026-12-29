import { logoUrl, parseList } from '../lib/content.js';
import styles from './ProjectTech.module.css';

// Display names for logo files in content/images/logo (file name -> label).
const LOGO_NAMES = {
  anaconda: 'Anaconda',
  angular: 'Angular',
  'claude-code': 'Claude Code',
  docker: 'Docker',
  javascript: 'JavaScript',
  mongodb: 'MongoDB',
  nextjs: 'Next.js',
  python: 'Python',
  react: 'React',
  typescript: 'TypeScript',
};

/**
 * Tags and technology logos of a project, taken from its front matter:
 *   tags: SPA, PWA, Game
 *   logos: react, javascript
 */
export default function ProjectTech({ meta }) {
  const tags = parseList(meta.tags);
  const logos = parseList(meta.logos)
    .map((name) => ({ name, src: logoUrl(name), label: LOGO_NAMES[name.toLowerCase()] ?? name }))
    .filter((logo) => logo.src);

  if (!tags.length && !logos.length) return null;

  return (
    <div className={styles.tech}>
      {tags.length > 0 && (
        <ul className={styles.tags} aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      )}
      {logos.length > 0 && (
        <ul className={styles.logos} aria-label="Technologies">
          {logos.map(({ name, src, label }) => (
            <li key={name} className={styles.logo} title={label}>
              <img src={src} alt={label} width="24" height="24" loading="lazy" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

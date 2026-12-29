import { Link, useLoaderData } from 'react-router';
import ProjectTech from '../components/ProjectTech.jsx';
import { loadCollection } from '../lib/content.js';
import styles from './Projects.module.css';

export async function projectsLoader() {
  return loadCollection('projects');
}

export default function Projects() {
  const projects = useLoaderData();

  return (
    <>
      <h1>Projects</h1>
      <ul className={styles.list}>
        {projects.map(({ slug, meta }) => (
          <li key={slug} className={styles.item}>
            <Link to={slug} className={styles.title}>
              {meta.title || slug}
            </Link>
            <ProjectTech meta={meta} />
            {meta.summary && <p className={styles.summary}>{meta.summary}</p>}
            <div className={styles.links}>
              {meta.demo && (
                <a href={meta.demo} target="_blank" rel="noreferrer">
                  Live app
                </a>
              )}
              {meta.github && (
                <a href={meta.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

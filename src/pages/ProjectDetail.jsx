import { Link, useLoaderData } from 'react-router';
import Markdown from '../components/Markdown.jsx';
import ProjectTech from '../components/ProjectTech.jsx';
import { loadDocument } from '../lib/content.js';
import styles from './Projects.module.css';

export async function projectLoader({ params }) {
  return loadDocument(`projects/${params.slug}`);
}

export default function ProjectDetail() {
  const { meta, body } = useLoaderData();

  return (
    <article>
      <Link to="/projects" className={styles.back}>
        ← All projects
      </Link>
      {meta.title && <h1 className={styles.heading}>{meta.title}</h1>}
      <ProjectTech meta={meta} />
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
      <Markdown>{body}</Markdown>
    </article>
  );
}

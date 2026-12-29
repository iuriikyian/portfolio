import { useLoaderData } from 'react-router';
import Markdown from '../components/Markdown.jsx';
import { loadDocument } from '../lib/content.js';

/** Creates a loader for a single Markdown document in /content. */
export const documentLoader = (name) => () => loadDocument(name);

/** Generic page rendering a single Markdown document (Experience, CV, Links). */
export default function MarkdownPage() {
  const { body } = useLoaderData();
  return <Markdown>{body}</Markdown>;
}

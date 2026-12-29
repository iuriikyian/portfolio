import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router';
import { resolveDocument, resolveImage } from '../lib/content.js';
import styles from './Markdown.module.css';

function MdLink({ href = '', children, ...rest }) {
  // Internal links stay inside the SPA; external links and PDFs open in a new tab.
  const pdf = /\.pdf([?#]|$)/i.test(href);
  if (href.startsWith('/') && !pdf) return <Link to={href}>{children}</Link>;
  const external = /^https?:/.test(href) || pdf;
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
}

export default function Markdown({ children }) {
  return (
    <div className={styles.markdown}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url, key) =>
          key === 'src' ? resolveImage(url) : defaultUrlTransform(resolveDocument(url))
        }
        components={{ a: MdLink }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

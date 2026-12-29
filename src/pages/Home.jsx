import { Link, useLoaderData } from "react-router";
import Markdown from "../components/Markdown.jsx";
import { loadDocument, resolveImage } from "../lib/content.js";
import styles from "./Home.module.css";

export async function homeLoader() {
  return loadDocument("home");
}

const SECTIONS = [
  {
    to: "/projects",
    title: "Projects",
    text: "GitHub projects and Demo applications ",
  },
  { to: "/links", title: "Links", text: "Useful references and resources" },
  { to: "/cv", title: "CV", text: "Résumé at a glance" },
];

export default function Home() {
  const { meta, body } = useLoaderData();

  return (
    <>
      <section className={styles.hero}>
        {meta.photo && (
          <img
            className={styles.photo}
            src={resolveImage(meta.photo)}
            alt={meta.name || "Profile photo"}
          />
        )}
        <div>
          <h1 className={styles.name}>{meta.name}</h1>
          {meta.tagline && <p className={styles.tagline}>{meta.tagline}</p>}
        </div>
      </section>

      <Markdown>{body}</Markdown>

      <nav className={styles.cards} aria-label="Sections">
        {SECTIONS.map((s) => (
          <Link key={s.to} to={s.to} className={styles.card}>
            <span className={styles.cardTitle}>{s.title} →</span>
            <span className={styles.cardText}>{s.text}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

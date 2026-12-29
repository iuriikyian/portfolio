import { NavLink, Outlet, useNavigation } from "react-router";
import styles from "./Layout.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/links", label: "Links" },
  { to: "/cv", label: "CV" },
];

export default function Layout() {
  const navigation = useNavigation();
  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main
        className={styles.main}
        data-loading={navigation.state === "loading" || undefined}
      >
        <Outlet />
      </main>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} Iurii Kyian
      </footer>
    </div>
  );
}

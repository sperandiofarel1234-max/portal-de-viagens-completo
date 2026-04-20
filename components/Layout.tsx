import Link from "next/link";
import styles from "./Layout.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link href="/" className={styles.logo}>
            🌍 Portal de Viagens
          </Link>
          <nav className={styles.nav}>
            <Link href="/" className={styles.link}>Início</Link>
            <Link href="/destinos" className={styles.link}>Destinos</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© 2026 Portal de Viagens • Todos os direitos reservados</p>
      </footer>
    </div>
  );
}
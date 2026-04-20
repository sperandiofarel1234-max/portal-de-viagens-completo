import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>🌍 Descubra o Mundo</h1>
      <p className={styles.subtitle}>
        Encontre os destinos mais incríveis e planeje sua próxima viagem dos sonhos
      </p>
      <Link href="/destinos" className={styles.ctaButton}>
        Ver todos os destinos
      </Link>
    </div>
  );
}
import { destinos } from "../../../lib/destinos";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

interface Props {
  params: { id: string };
}

export default function DestinoPage({ params }: Props) {
  const destino = destinos.find((d) => d.id === params.id);

  if (!destino) notFound();

  return (
    <div className={styles.container}>
      <img
        src={destino.imagem}
        alt={destino.nome}
        className={styles.image}
      />
      <h1 className={styles.title}>{destino.nome}</h1>
      <p className={styles.description}>{destino.descricao}</p>
      
      <Link href="/destinos" className={styles.backButton}>
        ← Voltar para a lista de destinos
      </Link>
    </div>
  );
}

// Geração estática das páginas
export async function generateStaticParams() {
  return destinos.map((destino) => ({
    id: destino.id,
  }));
}
import Link from "next/link";
import styles from "./CardDestino.module.css";
import { Destino } from "../lib/destinos";

interface Props {
  destino: Destino;
}

export default function CardDestino({ destino }: Props) {
  return (
    <div className={styles.card}>
      <img
        src={destino.imagem}
        alt={destino.nome}
        className={styles.image}
      />
      <div className={styles.content}>
        <h3 className={styles.title}>{destino.nome}</h3>
        <p className={styles.description}>{destino.descricao}</p>
        <Link href={`/destinos/${destino.id}`} className={styles.button}>
          Ver detalhes
        </Link>
      </div>
    </div>
  );
}
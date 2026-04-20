import CardDestino from "../../components/CardDestino";
import { destinos } from "../../lib/destinos";
import styles from "./destinos.module.css";

export default function DestinosPage() {
  return (
    <>
      <h1 className={styles.title}>Destinos Turísticos</h1>
      <div className={styles.grid}>
        {destinos.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </>
  );
}

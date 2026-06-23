
import Image from "next/image";
import styles from "./VisionBoard.module.css";

export default function VisionBoard({ items }) {
  return (
    <section className={styles.board}>
      {items.map((item) => (
        <div key={item.id} className={styles.card}>
          <div className={styles.imageWrapper}>
            <Image
              src={item.image}
              alt={item.title}
              fill
              className={styles.image}
            />
          </div>
          <div className={styles.overlay}>
            <h3>{item.title}</h3>
          </div>
        </div>
      ))}
    </section>
  );
}
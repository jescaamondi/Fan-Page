
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero({ title, tagline }) {
  return (
    <header className={styles.hero}>
      <div className={styles.photoCover }>
        <Image src="/profile.jpeg" alt="Jess" className={styles.photo} width={200} height={200} />
        </div>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.tagline}>{tagline}</p>
    </header>
  );
}
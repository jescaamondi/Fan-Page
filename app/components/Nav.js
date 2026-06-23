import Link from "next/link";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
     <nav className={styles.nav}>
      <span className={styles.logo}>✨ Jess</span>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>Home</Link>
        <Link href="/about" className={styles.link}>About</Link>
        <Link href="/faves" className={styles.link}>Favourites</Link>
      </div>
    </nav>
  );
}

    

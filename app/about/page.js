
import styles from "./About.module.css";
import Hero from "../components/Hero";

export default function About() {
  return (
    <main className={styles.container}>
      <Hero
        title=" ♥ Jess on a normal day"
        tagline="Parts of me that I would love you to experience."
      />
    
      <section className={styles.quote}>
        <p>"She believed she could, so she did." ✨</p>
      </section>

    
      <section className={styles.section}>
        <h2>Fun Facts About Me 🙈</h2>
        <ul className={styles.list}>
          <li>🎂 I bake when I'm happy AND when I'm sad</li>
          <li>⚽ I can't watch football alone — I get too excited</li>
          <li>🖤 Black is not just a color for me, it's a lifestyle</li>
          <li>🐶 I desperately want a small white dog</li>
          <li>💧 Water sports are my therapy</li>
          <li>🎵 When words fail, music speaks for me</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Things I Love Doing 💛</h2>
        <div className={styles.hobbies}>
          <span>🍰 Baking</span>
          <span>🎵 Music</span>
          <span>⚽ Football</span>
          <span>🏊 Water Sports</span>
          <span>📖 Reading</span>
          <span>💻 Coding</span>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Find Me Here 🌍</h2>
        <div className={styles.socials}>
          <a href="https://instagram.com/yourusername" className={styles.socialLink}>
            📸 Instagram
          </a>
          <a href="https://github.com/jescaamondi"  className={styles.socialLink}>
            💻 GitHub
          </a>
          <a href="https://twitter.com/yourusername"  className={styles.socialLink}>
            🐦 Twitter/X
          </a>
          <a href="https://linkedin.com/in/yourusername" className={styles.socialLink}>
            💼 LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}

import Card from "./Card";
import Link from "next/link";
import styles from "./CardGrid.module.css";


export default function CardGrid({ items }) {
  return (
    <div className={styles.cardLayout} >
      {items.map((item) => (
        <Link href={"/faves/" + item.id} key={item.id}>
            <Card name={item.name} emoji={item.emoji} image={item.image} />
        </Link>
        
      ))}
    </div>
  );
}


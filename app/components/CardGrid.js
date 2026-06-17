import Card from "./Card";
import Link from "next/link";


export default function CardGrid({ items }) {
  return (
    <div className="card-layout" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem", marginTop: "2rem"}}>
      {items.map((item) => (
        <Link href={"/faves/" + item.id} key={item.id}>
            <Card name={item.name} blurb={item.blurb} rating={item.rating} emoji={item.emoji} image={item.image} />
        </Link>
        
      ))}
    </div>
  );
}


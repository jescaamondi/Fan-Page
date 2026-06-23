
import { items } from "../data";
import CardGrid from "../components/CardGrid";
import Hero from "../components/Hero";

export default function FavesPage() {
  return (
    <main>
      <Hero
        title="🌟 My Favourites"
        tagline="Everything that makes me, me."
      />
      <CardGrid items={items} />
    </main>
  );
}

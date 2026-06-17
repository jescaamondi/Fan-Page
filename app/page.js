//the html of the app inside a return is a jsx, everything inside the return lives in one main


import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {// this function returns what the scree looks like
  return (
    <main>
      <Hero
      title=" ♥ Jess on a normal day"
      tagline="Parts of me that I would love you to experience." />
     <CardGrid items={items} />
    </main>
  );
}

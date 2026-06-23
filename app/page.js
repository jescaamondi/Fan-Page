//the html of the app inside a return is a jsx, everything inside the return lives in one main

import { visionItems } from "./data";
import Hero from "./components/Hero";
import VisionBoard from "./components/VisionBoard";
import CardGrid from "./components/CardGrid";

export default function Home() {// this function returns what the screen looks like
  return (
    <main>
      <Hero
      title=" ♥ Where I want to be"
      tagline="When you get a chance to dream, DREAM" />
            
     <VisionBoard items={visionItems} />
    </main>
  );
}

import Image from "next/image";
import PokemonComponent from "./PokemonComponent";

export default function Home() {
  return (
    <div>
      <PokemonComponent pokemonName="pikachu" />
    </div>
  );
}

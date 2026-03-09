type PokemonComponentProps = {pokemonName: string};
type AbilityObject = {ability:{name:string}}
type ExpectedJSON = {abilities:AbilityObject[],base_experience:number}
export default async function PokemonComponent(props:PokemonComponentProps)
{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + props.pokemonName);
    const json: ExpectedJSON = await response.json();
    return <div>
        <h3>{props.pokemonName}</h3>
        Abilities:
        <ul>
        {json.abilities.map(abilityObject=>{
            const ability = abilityObject.ability;
            return <li>{ability.name}</li>
        })}
        </ul>
        Base Experience:
        {json.base_experience}
    </div>
}
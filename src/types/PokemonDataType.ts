export interface PokemonDataType {
 count:number;
 next?:string,
 previous?:string,
 results:PokemonNameUrlDataType[]
};

export interface PokemonNameUrlDataType {
    name:string;
    url:string;
}
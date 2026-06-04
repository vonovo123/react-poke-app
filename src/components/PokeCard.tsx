import axios from 'axios'
import React, { useEffect, useState } from 'react'
import LazyImage from './LazyImage.tsx';
import { Link } from 'react-router-dom';
import type { PokemonCardDisplayType, PokemonCardType } from '../types/PokemonCardType';

interface PokeCardProps {
  url:string;
  name:string;
}

interface PokemonDataType {
  id:number;
  name:string;
  type:string;
}

const PokeCard = ({url,name}:PokeCardProps) => {

  const [pokemonCard,setPokemonCard] = useState<PokemonDataType>({id:0, name:"", type:""});
  
    const bg = `bg-${pokemonCard?.type}`;
    const border = `border-${pokemonCard?.type}`;
    const text = `text-${pokemonCard?.type}`;
    const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonCard?.id}.png`;

  useEffect(()=>{
    fetchPokeDetailData();
  },[])

  async function fetchPokeDetailData(){
    try {
        const res = await axios.get<PokemonCardType>(url)
        //await new Promise((rs) => setTimeout(rs,Math.random() * 1000))
        setPokemonCard(formatPokemonData(res.data))        
    } catch (error) {
        
    }
  }

  function formatPokemonData(data:PokemonCardType):PokemonDataType{
    const {id, types, name} = data;  
    const PokeData:PokemonCardDisplayType = {
      id,
      name,
      type:types[0].type.name
    }
    return PokeData
  }

    return (
      <>
      {pokemonCard && 
        <Link to={`/pokemon/${name}`}
          className={`box-border rounded-lg ${border} w-[8.5rem] h-[8.5rem] z-0 bg-slate-800 justify-between items-center`}
        >
          <div className={`${text} h-[1.5rem] text-xs w-full pt-1 px-2  text-right rounded-t-lg`}>
              #{pokemonCard?.id?.toString().padStart(3, '00')}
          </div>
          <div className={`w-full f-6 flex items-center justify-center`}>
              <div
                  className={`box-border relative flex w-full h-[5.5rem] basis justify-center items-center`}
              >
                <LazyImage url={img} alt={name}></LazyImage>
              </div>
          </div>
          <div 
            className={`${bg} text-center text-xs text-zinc-100 h-[1.5rem] rounded-b-lg uppercase font-medium  pt-1`}
          >
            {pokemonCard.name}
          </div>
        </Link>
      }
    
      </>
      
  )
}

export default PokeCard
import { useEffect, useState } from 'react'
import axios from 'axios'
import PokeCard from '../../components/PokeCard';
import AutoComplete from '../../components/AutoComplete';
import type {PokemonDataType, PokemonNameUrlDataType } from '../../types/PokemonDataType';

function MainPage() {
  // API => response => state update => component rerender => state
  //모든 포켓몬 데이터를 가지고 있는 state
  const [allPokemons, setAllPokemons] = useState<PokemonNameUrlDataType[]>([]);
  //실제로 리스트로 보여주는 데이터를 가지고 있는 state
  const [displayedPokemons, setDisplayedPokemons] = useState<PokemonNameUrlDataType[]>([]);
  const limitNum = 20;
  const url = `https://pokeapi.co/api/v2/pokemon/?limit=1008&offset=0`;

  function filterDisplayPokemonData(allPokemonData:PokemonNameUrlDataType[], displayedPokemons:PokemonNameUrlDataType[]) {
    //모든 포켓몬 데이터에서 limitNum 만큼 더 가져오기
    //지금까지 보여주고 있는 포켓몬의 수 
    const limit = displayedPokemons.length + limitNum;
    return allPokemonData.filter((_,index:number) => index + 1 <= limit)
  }

  useEffect(()=>{
    fetchPokeData();
  },[])
  

  const fetchPokeData = async () => {
    try {
      //모든 포켓몬 데이터 기억하기
      const res = await axios.get<PokemonDataType>(url)
      setAllPokemons(res.data.results);
      //실제로 화면에 보여줄 포켓몬 리스트 기억
      setDisplayedPokemons(filterDisplayPokemonData(res.data.results as PokemonNameUrlDataType[],displayedPokemons));
    } catch (error) {
      console.error(error)
    }    
  }
  
  return (
    <article className='pt-6'>
      <header className='flex flex-col gap-2 w-full px-4 z-50'>
        <AutoComplete allPokemons={allPokemons} setDisplayedPokemons={setDisplayedPokemons}></AutoComplete>
      </header>
      <section className='pt-6 flex flex-col justify-content items-center overflow-auto z-0'>
        <div className='flex flex-row flex-wrap gap-[16px] items-center justify-center px-2 max-w-4xl'>
          {displayedPokemons.length > 0 ? (
            displayedPokemons.map(({url, name}:PokemonNameUrlDataType) => (
              
                <PokeCard url={url} name={name} key={url}></PokeCard>
            ))
          ):(
            <h2 className='font-medium text-lg text-slate-900 mb-1'>
              포켓몬이 없습니다.
            </h2>
          )}
        </div>
      </section>
          <div className='text-center'>
            {(allPokemons.length > displayedPokemons.length) && (displayedPokemons.length !== 1) && (
              <button onClick={()=> fetchPokeData()} className='bg-slate-800 px-6 py-2 my-4 text-base rounded-lg font-bold text-white'>
              더 보기
            </button>
            )}
            
          </div>
    </article>
  )
}

export default MainPage

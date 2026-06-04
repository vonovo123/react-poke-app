import type {
  NamedResource,
  PokemonAbility,
  PokemonCries,
  PokemonForm,
  PokemonGameIndex,
  PokemonHeldItem,
  PokemonMove,
  PokemonPastAbilityEntry,
  PokemonPastStats,
  PokemonTypeSlot,
} from './PokemonCardType';

/** charmander 등 일부 포켓몬은 성별 스프라이트가 null */
export interface PokemonSpeciesSpritesOther {
  dream_world: {
    front_default: string | null;
    front_female: string | null;
  };
  home: {
    front_default: string;
    front_female: string | null;
    front_shiny: string;
    front_shiny_female: string | null;
  };
  'official-artwork': {
    front_default: string;
    front_shiny: string;
  };
  showdown: {
    back_default: string;
    back_female: string | null;
    back_shiny: string;
    back_shiny_female: string | null;
    front_default: string;
    front_female: string | null;
    front_shiny: string;
    front_shiny_female: string | null;
  };
}

export interface PokemonSpeciesSprites {
  back_default: string;
  back_female: string | null;
  back_shiny: string;
  back_shiny_female: string | null;
  front_default: string;
  front_female: string | null;
  front_shiny: string;
  front_shiny_female: string | null;
  other: PokemonSpeciesSpritesOther;
}

export interface PokemonDetailStat {
  base_stat: number;
  effort: number;
  stat: NamedResource;
}
/**
 * GET https://pokeapi.co/api/v2/pokemon/{id|name} 응답
 * (예: charmander / id 4)
 *
 * 참고: species 상세(도감 설명 등)는 `/pokemon-species/{id}` 이며 구조가 다릅니다.
 */
export interface PokemonDetailType {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  order: number;
  is_default: boolean;
  location_area_encounters: string;
  types: PokemonTypeSlot[];
  stats: PokemonDetailStat[];
  abilities: PokemonAbility[];
  sprites: PokemonSpeciesSprites;
  cries: PokemonCries;
  species: NamedResource;
  forms: PokemonForm[];
  game_indices: PokemonGameIndex[];
  held_items: PokemonHeldItem[];
  moves: PokemonMove[];
  past_abilities: PokemonPastAbilityEntry[];
  past_stats: PokemonPastStats[];
  past_types: unknown[];
}

/** PokeAPI 공통: name + url */
export interface NamedResource {
  name: string;
  url: string;
}

export interface PokemonTypeSlot {
  slot: number;
  type: NamedResource;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedResource;
}

export interface PokemonAbility {
  ability: NamedResource | null;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonCries {
  latest: string;
  legacy: string;
}

export interface OfficialArtworkSprites {
  front_default: string;
  front_shiny: string;
}

export interface PokemonSpritesOther {
  dream_world: {
    front_default: string | null;
    front_female: string | null;
  };
  home: {
    front_default: string;
    front_female: string;
    front_shiny: string;
    front_shiny_female: string;
  };
  'official-artwork': OfficialArtworkSprites;
  showdown: {
    back_default: string;
    back_female: string | null;
    back_shiny: string;
    back_shiny_female: string | null;
    front_default: string;
    front_female: string;
    front_shiny: string;
    front_shiny_female: string;
  };
}

export interface PokemonSprites {
  back_default: string;
  back_female: string;
  back_shiny: string;
  back_shiny_female: string;
  front_default: string;
  front_female: string;
  front_shiny: string;
  front_shiny_female: string;
  other: PokemonSpritesOther;
}

export interface PokemonMoveLearnMethod {
  name: string;
  url: string;
}

export interface PokemonMoveVersionDetail {
  level_learned_at: number;
  move_learn_method: PokemonMoveLearnMethod;
  order: number | null;
  version_group: NamedResource;
}

export interface PokemonMove {
  move: NamedResource;
  version_group_details: PokemonMoveVersionDetail[];
}

export interface PokemonHeldItemVersionDetail {
  rarity: number;
  version: NamedResource;
}

export interface PokemonHeldItem {
  item: NamedResource;
  version_details: PokemonHeldItemVersionDetail[];
}

export interface PokemonGameIndex {
  game_index: number;
  version: NamedResource;
}

export interface PokemonForm {
  name: string;
  url: string;
}

export interface PokemonPastAbilityEntry {
  abilities: PokemonAbility[];
  generation: NamedResource;
}

export interface PokemonPastStatEntry {
  base_stat: number;
  effort: number;
  stat: NamedResource;
}

export interface PokemonPastStats {
  generation: NamedResource;
  stats: PokemonPastStatEntry[];
}

/**
 * GET https://pokeapi.co/api/v2/pokemon/{id|name} 응답
 * (예: raticate / id 20)
 */
export interface PokemonCardType {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  order: number;
  is_default: boolean;
  location_area_encounters: string;
  types: PokemonTypeSlot[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  sprites: PokemonSprites;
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

/** PokeCard에서 format 후 사용하는 형태 */
export interface PokemonCardDisplayType {
  id: number;
  name: string;
  type: string;
}

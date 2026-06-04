import type { NamedResource } from './PokemonCardType';

/** 타입 상성 항목 (예: ground, fire) */
export type TypeReference = NamedResource;

/**
 * GET https://pokeapi.co/api/v2/type/{id|name} 의 damage_relations
 * (예: fire / id 10)
 */
export interface DamageRelationType {
  double_damage_from: TypeReference[];
  double_damage_to: TypeReference[];
  half_damage_from: TypeReference[];
  half_damage_to: TypeReference[];
  no_damage_from: TypeReference[];
  no_damage_to: TypeReference[];
}

export interface PastDamageRelationEntry {
  damage_relations: DamageRelationType;
  generation: NamedResource;
}

export interface TypeGameIndex {
  game_index: number;
  generation: NamedResource;
}

export interface TypeLocalizedName {
  language: NamedResource;
  name: string;
}

export interface TypePokemonEntry {
  pokemon: NamedResource;
  slot: number;
}

export interface TypeSpriteIcons {
  name_icon: string;
  symbol_icon: string | null;
}

/** generation → game version → icons */
export type TypeSprites = Record<string, Record<string, TypeSpriteIcons>>;

/**
 * GET https://pokeapi.co/api/v2/type/{id|name} 전체 응답
 */
export interface DamageRelationTypeOfPokemon {
  id: number;
  name: string;
  damage_relations: DamageRelationType;
  past_damage_relations: PastDamageRelationEntry[];
  generation: NamedResource;
  move_damage_class: NamedResource;
  game_indices: TypeGameIndex[];
  moves: NamedResource[];
  names: TypeLocalizedName[];
  pokemon: TypePokemonEntry[];
  sprites: TypeSprites;
}

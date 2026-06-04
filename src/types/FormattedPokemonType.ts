import type { DamageRelationType } from './DamageRelationOfPokemon';

/** PokeAPI type.damage_relations (타입별 1개, 이중 타입이면 배열 길이 2) */
export type TypeDamageRelations = DamageRelationType;

export type StatName =
  | 'Hit Points'
  | 'Attack'
  | 'Defense'
  | 'Special Attack'
  | 'Special Defense'
  | 'Speed';

export interface PokemonStat {
  name: StatName;
  baseStat: number;
}

/**
 * DetailPage에서 fetch 후 format한 포켓몬 상세 데이터
 * (예: charmander / id 4)
 */
export interface FormattedPokemonType {
  id: number;
  name: string;
  weight: number;
  height: number;
  previous?: string;
  next?: string;
  abilities: string[];
  stats: PokemonStat[];
  DamageRelations: TypeDamageRelations[];
  types: string[];
  sprites: string[];
  description: string;
}

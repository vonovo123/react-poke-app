import type { NamedResource } from './PokemonCardType';

/** 단일 타입: 2x / 1/2x / 0x, 이중 타입 병합 후: 4x / 1/4x */
export type DamageMultiplierLabel = '2x' | '4x' | '1/2x' | '1/4x' | '0x';

export interface DamagePokemonEntry extends NamedResource {
  damageValue: DamageMultiplierLabel;
}

/**
 * DamageRelations에서 API 상성을 가공한 UI용 형태
 * (from 기준: double_damage = 약점, half_damage = 저항, no_damage = 면역)
 */
export interface DamagePokemonFormType {
  double_damage?: DamagePokemonEntry[];
  half_damage?: DamagePokemonEntry[];
  no_damage?: DamagePokemonEntry[];
}

export interface DamageFromAndToType {
  from?: DamagePokemonFormType;
  to?: DamagePokemonFormType;  
}
import type { NamedResource } from './PokemonCardType';

export interface UrlResource {
  url: string;
}

export interface SpeciesFlavorTextEntry {
  flavor_text: string;
  language: NamedResource;
  version: NamedResource;
}

export interface SpeciesLocalizedName {
  language: NamedResource;
  name: string;
}

export interface SpeciesGenus {
  genus: string;
  language: NamedResource;
}

export interface PalParkEncounter {
  area: NamedResource;
  base_score: number;
  rate: number;
}

export interface PokedexNumberEntry {
  entry_number: number;
  pokedex: NamedResource;
}

export interface SpeciesVariety {
  is_default: boolean;
  pokemon: NamedResource;
}

/**
 * GET https://pokeapi.co/api/v2/pokemon-species/{id|name}
 * (예: charmander / id 4)
 */
export interface PokemonSpeciesType {
  id: number;
  name: string;
  order: number;
  base_happiness: number;
  capture_rate: number;
  gender_rate: number;
  hatch_counter: number;
  forms_switchable: boolean;
  has_gender_differences: boolean;
  is_baby: boolean;
  is_legendary: boolean;
  is_mythical: boolean;
  color: NamedResource;
  egg_groups: NamedResource[];
  evolution_chain: UrlResource;
  evolves_from_species: NamedResource | null;
  flavor_text_entries: SpeciesFlavorTextEntry[];
  form_descriptions: unknown[];
  genera: SpeciesGenus[];
  generation: NamedResource;
  growth_rate: NamedResource;
  habitat: NamedResource;
  shape: NamedResource;
  names: SpeciesLocalizedName[];
  pal_park_encounters: PalParkEncounter[];
  pokedex_numbers: PokedexNumberEntry[];
  varieties: SpeciesVariety[];
}

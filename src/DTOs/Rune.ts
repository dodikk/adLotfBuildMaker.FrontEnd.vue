import { type RuneShape } from "./RuneShapeEnum";

export interface RuneDto {
  //
  //   names are case-sensitive
  // , should match json exactly
  //
  id: string;
  runeShape: RuneShape;
  name: string;
  weaponEffectText: string;
  shieldEffectText: string;
}

export interface PutRuneDto {
  runeShape: RuneShape;
  name: string;
  weaponEffectText: string;
  shieldEffectText: string;
}

export interface PostRuneDto {
  runeShape: RuneShape;
  name: string;
  weaponEffectText: string;
  shieldEffectText: string;
}

import { type RuneShape } from "./RuneShapeEnum";

export interface RuneDto {
  Id: string;
  RuneShape: RuneShape;
  Name: string;
  WeaponEffectText: string;
  ShieldEffectText: string;
}

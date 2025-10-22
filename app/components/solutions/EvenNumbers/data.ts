export type AnimalType = "tiger" | "lion";

export type IAnimal = { animal: AnimalType; id: number; moved?: boolean };

export const initialAnimals: IAnimal[] = Array.from({ length: 50 }, (_, i) => ({
  animal: i % 2 == 0 ? "tiger" : "lion",
  id: i + 11,
}));

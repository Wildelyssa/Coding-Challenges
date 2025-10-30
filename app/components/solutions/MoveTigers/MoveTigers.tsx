"use client";
import { Button } from "@radix-ui/themes";
import Cage from "./Cage";
import { useState } from "react";
import { IAnimal, initialAnimals } from "./data";

const DisplayEvenNumbers = () => {
  // To Do => extend task by adding a button to move just one tiger at a time to the tiger array

  // use one source of truth for both arrays
  const [animals, setAnimals] = useState<IAnimal[]>(initialAnimals);

  const movedTigers = animals.filter((animal) => animal.moved);
  const remainingAnimals = animals.filter((animal) => !animal.moved);

  const moveAllTigers = () => {
    // add moved flag to moved tigers
    setAnimals((prev) =>
      prev.map((animal) =>
        animal.animal === "tiger" ? { ...animal, moved: true } : animal
      )
    );
  };

  const noTigersInArray =
    // use some instead of filter => sort circuits after the first matching element found, more performant
    !remainingAnimals.some((animal) => animal.animal === "tiger");

  const resetAnimals = () => {
    setAnimals(initialAnimals);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-col gap-1">
        <h2>Moved Tigers</h2>
        <div className="flex flex-row gap-1 flex-wrap min-h-[100px]">
          {movedTigers.map((animal) => (
            <Cage key={animal.id} animal={animal.animal} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <h2>Remaining Animals</h2>
        <div className="flex flex-row gap-1 flex-wrap min-h-[100px]">
          {remainingAnimals.map((animal) => (
            <Cage key={animal.id} animal={animal.animal} />
          ))}
        </div>
      </div>

      <div className="flex flex-row gap-1">
        {/* <Button onClick={moveTiger}>Move Tiger</Button> */}
        <Button disabled={noTigersInArray} onClick={moveAllTigers}>
          Move All Tigers
        </Button>
        <Button onClick={resetAnimals}>Reset</Button>
      </div>
    </div>
  );
};

export default DisplayEvenNumbers;

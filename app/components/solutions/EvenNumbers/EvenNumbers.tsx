"use client";
import { Button } from "@radix-ui/themes";
import { useState } from "react";
import Square from "./Square";
export type INumberItem = { number: number; id: number };

export const numbersArray: INumberItem[] = Array.from(
  { length: 50 },
  (_, i) => ({ number: i + 1, id: i })
);

export default function EvenNumbers() {
  const [showEven, setShowEven] = useState(false);

  const result = showEven
    ? numbersArray.filter((number) => number.number % 2 === 0)
    : numbersArray;

  const toggleResult = () => {
    showEven ? setShowEven(false) : setShowEven(true);
  };

  // further improvements: fix UI shift on button press, extract further into reusable components

  return (
    <div className="flex flex-col items-start gap-2">
      <h2 className="font-semibold">All Numbers (1–50)</h2>
      <div className="flex flex-row gap-2 flex-wrap">
        {numbersArray.map((item) => (
          <Square id={item.id} number={item.number} />
        ))}
      </div>

      <h2 className="font-semibold">Result</h2>
      <div className="flex flex-row gap-2 flex-wrap">
        {result.map((item) => (
          <Square id={item.id} number={item.number} />
        ))}
      </div>
      <div className="flex gap-2">
        <Button onClick={toggleResult}>
          {showEven ? "Show Even Numbers" : "Reset Array"}
        </Button>
      </div>
    </div>
  );
}

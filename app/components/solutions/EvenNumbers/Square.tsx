import { cn } from "@/app/lib/utils";
import { INumberItem } from "./EvenNumbers";

const Square = ({ id, number }: INumberItem) => {
  return (
    <div
      key={id}
      className={cn(
        "flex flex-col flex-wrap items-center justify-center bg-purple-800 w-[40px] aspect-square p-2 rounded-md",
        number % 2 !== 0 && "bg-blue-900"
      )}
    >
      {number}
    </div>
  );
};

export default Square;

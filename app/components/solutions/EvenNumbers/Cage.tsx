import { cn } from "@/app/lib/utils";
import { AnimalType } from "./data";

const Cage = ({ animal }: { animal: AnimalType }) => {
  if (!animal) return null;

  const tiger = animal === "tiger";

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center aspect-square w-12 rounded-md bg-cyan-100",
        tiger && "bg-amber-100"
      )}
    >
      <p className="text-2xl">{tiger ? "🐯" : "🦁"}</p>
    </div>
  );
};

export default Cage;

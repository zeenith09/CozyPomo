import { cx } from "@/lib/cx";
import "./CycleDots.css";

type CycleDotsProps = { rounds: number; complete: number; current: number };

export function CycleDots({ rounds, complete, current }: CycleDotsProps) {
  return (
    <div className="cycle-dots" aria-hidden="true">
      {Array.from({ length: rounds }, (_, i) => (
        <span
          key={i}
          className={cx(
            "cycle-dots__dot",
            i < complete
              ? "cycle-dots__dot--done"
              : i === current - 1 && "cycle-dots__dot--current",
          )}
        />
      ))}
    </div>
  );
}

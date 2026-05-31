import s from "./Stars.module.css";

interface StarsProps {
  value: number;
  max?: number;
}

export function Stars({ value, max = 5 }: StarsProps) {
  return (
    <span
      className={s.stars}
      aria-label={`${value} out of ${max} stars`}
      role="img"
    >
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={i < value ? s.on : s.off}
          aria-hidden="true"
        >
          {i < value ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}

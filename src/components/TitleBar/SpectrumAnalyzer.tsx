import s from "./SpectrumAnalyzer.module.css";

const BAR_COUNT = 14;

export function SpectrumAnalyzer() {
  return (
    <div className={s.spectrum} aria-hidden="true">
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <div
          key={i}
          className={s.bar}
          style={{
            animationDelay: `${i * 67}ms`,
            animationDuration: `${620 + (i % 4) * 110}ms`,
          }}
        />
      ))}
    </div>
  );
}

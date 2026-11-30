"use client";

interface TestimonialWaveformProps {
  isSpeaking: boolean;
  speechEnergy: number;
  speechTick: number;
}

const barHeights = [35, 62, 88, 52, 95, 70, 45, 82, 58, 38];

export default function TestimonialWaveform({
  isSpeaking,
  speechEnergy,
  speechTick,
}: TestimonialWaveformProps) {
  return (
    <div className="ts_waveform" aria-hidden="true">
      {barHeights.map((baseHeight, idx) => {
        const waveFactor = isSpeaking
          ? 0.38 +
            0.62 *
              Math.abs(Math.sin(speechTick * 0.75 + idx * 0.65)) *
              (0.4 + 0.6 * speechEnergy)
          : 0.35;

        const scaleY = isSpeaking ? Math.min(1, Math.max(0.25, waveFactor)) : 0.35;

        return (
          <span
            key={idx}
            className={`ts_wave_bar ${isSpeaking ? "is-speaking" : ""}`}
            style={{
              height: `${baseHeight}%`,
              transform: `scaleY(${scaleY.toFixed(3)})`,
              opacity: isSpeaking ? 0.65 + 0.35 * speechEnergy : 0.55,
            }}
          />
        );
      })}
    </div>
  );
}

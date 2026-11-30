"use client";

interface TestimonialDotsProps {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function TestimonialDots({
  total,
  activeIndex,
  onSelect,
}: TestimonialDotsProps) {
  return (
    <div
      className="ts_dots"
      role="tablist"
      aria-label="Testimonial pagination"
    >
      {Array.from({ length: total }).map((_, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`View testimonial ${idx + 1} of ${total}`}
            onClick={() => onSelect(idx)}
            className={`ts_dot ${isActive ? "is-active" : ""}`}
          />
        );
      })}
    </div>
  );
}

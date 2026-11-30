"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getInitials,
  testimonials,
  type Testimonial,
} from "@/data/testimonials";
import TestimonialDots from "./TestimonialDots";
import TestimonialWaveform from "./TestimonialWaveform";
import "./TestimonialShowcase.scss";

function AvatarImage({ item }: { item: Testimonial }) {
  const [hasError, setHasError] = useState(false);

  if (!item.photo || hasError) {
    return <div className="ts_avatar_fallback">{getInitials(item.name)}</div>;
  }

  return (
    <Image
      src={item.photo}
      alt={
        item.organization
          ? `${item.name}, ${item.designation}, ${item.organization}`
          : `${item.name}, ${item.designation}`
      }
      fill
      sizes="(max-width: 768px) 220px, 300px"
      onError={() => setHasError(true)}
    />
  );
}

export default function TestimonialShowcase() {
  const total = testimonials.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnergy, setSpeechEnergy] = useState(0);
  const [speechTick, setSpeechTick] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const autoPlayRef = useRef(autoPlay);
  const isAdvancingRef = useRef(false);
  const lastBoundaryAtRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const preferredVoiceRef = useRef<{
    voice: SpeechSynthesisVoice | null;
    isMale: boolean;
  }>({ voice: null, isMale: false });

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  const pickBestVoice = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return { voice: null, isMale: false };
    }
    const voices = window.speechSynthesis.getVoices();
    const englishVoices = voices.filter((v) =>
      v.lang.toLowerCase().startsWith("en")
    );
    const indianEnglishVoices = englishVoices.filter(
      (v) => v.lang.toLowerCase() === "en-in" || /india/i.test(v.name)
    );

    const malePattern =
      /\b(male|prabhat|ravi|rishi|hemant|ravindra|arjun|kabir|madhur|aarav|david|mark|george|daniel|ryan|guy|arthur|oliver|james|alex|aaron|fred|andrew|christopher|eric|brian|roger|thomas)\b/i;
    const femalePattern =
      /\b(female|heera|neerja|veena|swara|priya|zira|hazel|susan|samantha|victoria|karen|serena|aria|jenny|libby|sonia|natasha)\b/i;

    const indianMale = indianEnglishVoices.find(
      (v) => malePattern.test(v.name) && !femalePattern.test(v.name)
    );
    if (indianMale) return { voice: indianMale, isMale: true };

    const anyEnglishMale = englishVoices.find(
      (v) => malePattern.test(v.name) && !femalePattern.test(v.name)
    );
    if (anyEnglishMale) return { voice: anyEnglishMale, isMale: true };

    const indianNeutral = indianEnglishVoices.find(
      (v) => !femalePattern.test(v.name)
    );
    if (indianNeutral) return { voice: indianNeutral, isMale: false };

    const fallback =
      indianEnglishVoices[0] ||
      englishVoices.find((v) => v.lang.toLowerCase() === "en-gb") ||
      englishVoices.find((v) => v.lang.toLowerCase() === "en-us") ||
      englishVoices[0] ||
      null;

    return { voice: fallback, isMale: false };
  }, []);

  useEffect(() => {
    const supported =
      typeof window !== "undefined" && "speechSynthesis" in window;
    setSpeechSupported(supported);
    if (!supported) return;

    const updateVoice = () => {
      preferredVoiceRef.current = pickBestVoice();
    };

    updateVoice();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoice);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", updateVoice);
      if (timerRef.current) clearInterval(timerRef.current);
      window.speechSynthesis.cancel();
    };
  }, [pickBestVoice]);

  const clearSpeechTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    clearSpeechTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      isAdvancingRef.current = true;
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeechEnergy(0);
  }, [clearSpeechTimer]);

  const speakIndex = useCallback(
    (index: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }

      window.speechSynthesis.cancel();
      isAdvancingRef.current = false;

      const item = testimonials[index];
      const utterance = new SpeechSynthesisUtterance(item.feedback);
      utterance.rate = 0.95;

      const { voice: selectedVoice, isMale } =
        preferredVoiceRef.current.voice
          ? preferredVoiceRef.current
          : pickBestVoice();

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      } else {
        utterance.lang = "en-IN";
      }
      if (!isMale) {
        utterance.pitch = 0.78;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpeechEnergy(0.75);
        lastBoundaryAtRef.current = Date.now();
        clearSpeechTimer();
        timerRef.current = setInterval(() => {
          const elapsed = Date.now() - lastBoundaryAtRef.current;
          setSpeechTick((t) => t + 1);
          setSpeechEnergy((prev) => {
            if (elapsed > 360) {
              // Gentle fallback cadence if browser doesn't emit frequent boundary events
              return 0.35 + 0.35 * Math.abs(Math.sin(Date.now() / 180));
            }
            return Math.max(0.25, prev * 0.84);
          });
        }, 75);
      };

      utterance.onboundary = (event) => {
        lastBoundaryAtRef.current = Date.now();
        const wordLen = event.charLength || 4;
        const burst = Math.min(1, 0.55 + wordLen * 0.06);
        setSpeechEnergy(burst);
        setSpeechTick((t) => t + 1);
      };

      utterance.onend = () => {
        clearSpeechTimer();
        setIsSpeaking(false);
        setSpeechEnergy(0);
        if (!isAdvancingRef.current && autoPlayRef.current) {
          const nextIdx = (index + 1) % total;
          setActiveIndex(nextIdx);
          speakIndex(nextIdx);
        }
      };

      utterance.onerror = () => {
        clearSpeechTimer();
        setIsSpeaking(false);
        setSpeechEnergy(0);
      };

      window.speechSynthesis.speak(utterance);
    },
    [clearSpeechTimer, pickBestVoice, total]
  );

  const goTo = useCallback(
    (nextIndex: number) => {
      stopSpeech();
      setActiveIndex(((nextIndex % total) + total) % total);
    },
    [stopSpeech, total]
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
    } else {
      speakIndex(activeIndex);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeItem = testimonials[activeIndex];

  return (
    <section
      aria-label="Client testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="testimonial_showcase_section"
    >
      <div className="ts_container">
        <div className="ts_header_row">
          <TestimonialDots
            total={total}
            activeIndex={activeIndex}
            onSelect={goTo}
          />
        </div>

        <div
          className="ts_coverflow"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {testimonials.map((item, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);
            if (absOffset > 3) return null;

            const isCenter = offset === 0;
            const isDesktopOnly = absOffset > 1;
            const zIndex = 30 - absOffset * 5;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Select testimonial from ${item.name}`}
                style={
                  {
                    "--ts-dir": Math.sign(offset),
                    zIndex,
                  } as React.CSSProperties
                }
                className={`ts_slide is-offset-${absOffset} ${isDesktopOnly ? "is-desktop-only" : ""
                  }`}
              >
                <div className={`ts_avatar_circle ${isCenter ? "is-center" : ""}`}>
                  <AvatarImage item={item} />
                </div>
              </button>
            );
          })}
        </div>

        <div className="ts_controls_wrap">
          <div className="ts_controls">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="ts_nav_btn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="6" y1="5" x2="6" y2="19" />
                <polyline points="17 18 11 12 17 6" />
              </svg>
            </button>

            {speechSupported && (
              <>
                <TestimonialWaveform
                  isSpeaking={isSpeaking}
                  speechEnergy={speechEnergy}
                  speechTick={speechTick}
                />
                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  aria-label={
                    isSpeaking
                      ? `Stop reading ${activeItem.name}'s feedback`
                      : `Play ${activeItem.name}'s feedback aloud`
                  }
                  className={`ts_play_btn ${isSpeaking ? "is-speaking" : ""}`}
                >
                  {isSpeaking ? (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ marginLeft: "2px" }}
                      aria-hidden="true"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </button>
                <TestimonialWaveform
                  isSpeaking={isSpeaking}
                  speechEnergy={speechEnergy}
                  speechTick={speechTick + 3}
                />
              </>
            )}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="ts_nav_btn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="7 18 13 12 7 6" />
                <line x1="18" y1="5" x2="18" y2="19" />
              </svg>
            </button>
          </div>

          <p className="ts_caption">
            {activeItem.name}
            <span>{activeItem.designation}</span>
          </p>

          {speechSupported && (
            <label className="ts_autoplay_toggle">
              <input
                type="checkbox"
                checked={autoPlay}
                onChange={(e) => setAutoPlay(e.target.checked)}
              />
              <span>Auto-play</span>
            </label>
          )}
        </div>
      </div>
    </section>
  );
}

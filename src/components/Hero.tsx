import { motion, useReducedMotion } from "motion/react";
import { CalendarPlus, ChevronDown, Heart, Sparkles } from "lucide-react";

import {
  CEREMONY_VENUES,
  COUPLE_INFO,
  WEDDING_IMAGES,
} from "../data/weddingData";

import { downloadWeddingIcs } from "../utils/calendar";
import { SafeImage } from "./SafeImage";

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const reduceMotion = useReducedMotion();

  const handleSaveCalendar = () => {
    const brideVenue = CEREMONY_VENUES[0];

    downloadWeddingIcs({
      title: `Lễ Thành Hôn ${COUPLE_INFO.bride.fullName} & ${COUPLE_INFO.groom.fullName}`,
      description:
        "Lễ Vu Quy ngày 19/12/2026 tại Tư gia Nhà Gái và Lễ Tân Hôn ngày 20/12/2026 tại Tư gia Nhà Trai.",
      location: `${brideVenue.sideTitle}: ${brideVenue.address}`,
      startIso: COUPLE_INFO.brideWeddingDateIso,
      endIso: COUPLE_INFO.groomWeddingEndIso,
    });
  };

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-[#18120F] px-4 py-28 text-center sm:px-8 sm:py-32"
    >
      {/* ======================================== */}
      {/* BACKGROUND IMAGE */}
      {/* ======================================== */}

      <div className="absolute inset-0 -z-30">
        <SafeImage
          src={WEDDING_IMAGES.hero}
          alt="Ảnh cưới của cô dâu và chú rể"
          loading="eager"
          className="h-full w-full object-cover object-[center_35%] sm:object-center"
        />
      </div>

      {/* One lightweight overlay */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#17100D]/55 via-[#17100D]/35 to-[#130D09]/90" />

      {/* Static golden ambient light */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(204,166,109,0.13), transparent 60%)",
        }}
      />

      {/* ======================================== */}
      {/* DECORATIVE FRAME */}
      {/* ======================================== */}

      <div className="pointer-events-none absolute inset-3 z-10 sm:inset-5 lg:inset-7">
        <div className="absolute inset-0 rounded-2xl border border-[#E8D0A2]/25" />

        {/* Corner decorations */}
        <div className="absolute left-0 top-0 h-9 w-9 rounded-tl-lg border-l border-t border-[#DFC18E]/80 sm:h-14 sm:w-14" />

        <div className="absolute right-0 top-0 h-9 w-9 rounded-tr-lg border-r border-t border-[#DFC18E]/80 sm:h-14 sm:w-14" />

        <div className="absolute bottom-0 left-0 h-9 w-9 rounded-bl-lg border-b border-l border-[#DFC18E]/80 sm:h-14 sm:w-14" />

        <div className="absolute bottom-0 right-0 h-9 w-9 rounded-br-lg border-b border-r border-[#DFC18E]/80 sm:h-14 sm:w-14" />

        {/* Top ornament */}
        <div className="absolute left-1/2 top-4 flex -translate-x-1/2 items-center gap-3 sm:top-6">
          <span className="h-px w-7 bg-[#DFC18E]/60 sm:w-12" />
          <Sparkles size={15} strokeWidth={1.2} className="text-[#E9D0A3]" />
          <span className="h-px w-7 bg-[#DFC18E]/60 sm:w-12" />
        </div>
      </div>

      {/* ======================================== */}
      {/* MAIN CONTENT */}
      {/* ======================================== */}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center"
      >
        {/* Small heading */}
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-[#D7B77F]/70 sm:w-12" />

          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#EBD3AA] sm:text-xs">
            Save The Date
          </span>

          <span className="h-px w-7 bg-[#D7B77F]/70 sm:w-12" />
        </div>

        {/* Intro */}
        <p className="mt-6 font-serif text-xs italic tracking-[0.12em] text-[#F0DFC5] sm:text-base">
          Một câu chuyện tình yêu, một hành trình hạnh phúc
        </p>

        {/* Couple names */}
        <h1 className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 font-script text-[clamp(2.8rem,8vw,6rem)] leading-tight text-[#FFF8EB] drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)] sm:gap-x-6">
          <span>{COUPLE_INFO.groom.shortName}</span>

          <span className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light text-[#E9C995]">
            &amp;
          </span>

          <span>{COUPLE_INFO.bride.shortName}</span>
        </h1>

        {/* Elegant divider */}
        <div className="mt-5 flex w-full max-w-xs items-center gap-4 sm:max-w-sm">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#DCC08F]" />

          <Heart
            size={17}
            strokeWidth={1.2}
            className="fill-[#D8B784] text-[#D8B784]"
          />

          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#DCC08F]" />
        </div>

        {/* Invitation */}
        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#E9D1AC] sm:text-xs">
          Trân trọng kính mời quý khách đến chung vui
        </p>

        {/* ======================================== */}
        {/* WEDDING DATE */}
        {/* ======================================== */}

        <div className="mt-9 grid w-full max-w-xl grid-cols-[1fr_auto_1fr] items-center rounded-2xl border border-[#E9D2AA]/30 bg-[#19120D]/55 px-3 py-5 sm:px-8 sm:py-7">
          {/* Vu Quy */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E4C28F] sm:text-xs">
              Lễ Vu Quy
            </span>

            <span className="font-display text-[clamp(1.15rem,5vw,2.1rem)] font-medium tracking-wide text-[#FFF6E9]">
              19.12.2026
            </span>

            <span className="text-[9px] tracking-[0.2em] text-[#D8C7AE] sm:text-[10px]">
              NHÀ GÁI
            </span>
          </div>

          {/* Divider */}
          <div className="mx-2 flex flex-col items-center gap-2 sm:mx-6">
            <span className="h-5 w-px bg-[#D8B784]/50" />

            <Heart
              size={17}
              className="fill-[#D8B784] text-[#D8B784]"
              strokeWidth={1.2}
            />

            <span className="h-5 w-px bg-[#D8B784]/50" />
          </div>

          {/* Tan Hon */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E4C28F] sm:text-xs">
              Lễ Tân Hôn
            </span>

            <span className="font-display text-[clamp(1.15rem,5vw,2.1rem)] font-medium tracking-wide text-[#FFF6E9]">
              20.12.2026
            </span>

            <span className="text-[9px] tracking-[0.2em] text-[#D8C7AE] sm:text-[10px]">
              NHÀ TRAI
            </span>
          </div>
        </div>

        {/* Lunar date */}
        <p className="mt-5 font-serif text-xs italic tracking-wide text-[#E9D6B9] sm:text-sm">
          {COUPLE_INFO.lunarDateRange}
        </p>

        {/* ======================================== */}
        {/* ACTION BUTTONS */}
        {/* ======================================== */}

        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          {/* Explore */}
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E8CCA1] bg-[#E8CCA1] px-7 py-3 text-[10px] font-semibold tracking-[0.12em] text-[#39281A] uppercase transition-colors duration-200 hover:bg-[#F4DFBA] active:scale-[0.98] sm:text-xs"
          >
            Xem lời mời &amp; lịch trình
            <ChevronDown
              size={15}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>

          {/* Calendar */}
          <button
            type="button"
            onClick={handleSaveCalendar}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E8D2B0]/60 bg-[#211810]/50 px-7 py-3 text-[10px] font-medium tracking-[0.12em] text-[#FFF7EA] uppercase transition-colors duration-200 hover:border-[#E8CCA1] hover:bg-[#35271B] active:scale-[0.98] sm:text-xs"
          >
            <CalendarPlus size={15} className="text-[#E8CCA1]" />
            Lưu vào lịch
          </button>
        </div>

        {/* Bottom tagline */}
        <p className="mt-8 font-serif text-[10px] italic tracking-[0.16em] text-[#E8D5B7]/80 sm:text-xs">
          Forever begins with you
        </p>
      </motion.div>

      {/* ======================================== */}
      {/* SCROLL INDICATOR */}
      {/* ======================================== */}

      <button
        type="button"
        onClick={onExplore}
        aria-label="Khám phá thiệp cưới"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#E8D2B0]/80 transition-colors hover:text-white sm:bottom-7"
      >
        <span className="text-[8px] tracking-[0.25em] uppercase">
          Scroll to explore
        </span>

        <ChevronDown size={18} strokeWidth={1.3} />
      </button>
    </section>
  );
}

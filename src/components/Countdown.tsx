import { useMemo, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  CalendarDays,
  CalendarPlus,
  Check,
  Heart,
  Moon,
  MapPin,
  Clock,
  Sparkles,
  Sun,
} from "lucide-react";

import { CEREMONY_VENUES, COUPLE_INFO } from "../data/weddingData";

import { useCountdown } from "../hooks/useCountdown";
import { padTwo } from "../utils/countdown";
import { downloadWeddingIcs } from "../utils/calendar";
import { buildMonthGrid } from "../utils/calendarGrid";

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

type WeddingSide = "bride" | "groom";

/* ==========================================
   MAIN COMPONENT
========================================== */

export function Countdown() {
  const [selectedSide, setSelectedSide] = useState<WeddingSide>("bride");

  const reduceMotion = useReducedMotion();

  const activeVenue =
    selectedSide === "bride" ? CEREMONY_VENUES[0] : CEREMONY_VENUES[1];

  const brideVenue = CEREMONY_VENUES[0];
  const groomVenue = CEREMONY_VENUES[1];

  const remaining = useCountdown(activeVenue.isoStart);

  const monthCells = useMemo(() => buildMonthGrid(2026, 12), []);

  /* Countdown units */
  const units = [
    {
      key: "days",
      label: "Ngày",
      value: String(remaining.days).padStart(2, "0"),
    },
    {
      key: "hours",
      label: "Giờ",
      value: padTwo(remaining.hours),
    },
    {
      key: "minutes",
      label: "Phút",
      value: padTwo(remaining.minutes),
    },
    {
      key: "seconds",
      label: "Giây",
      value: padTwo(remaining.seconds),
    },
  ];

  /* Save calendar */
  const handleDownloadIcs = () => {
    downloadWeddingIcs({
      title: `${activeVenue.ceremonyTitle} · ${COUPLE_INFO.bride.shortName} & ${COUPLE_INFO.groom.shortName}`,
      description: `Trân trọng kính mời quý khách tham dự ${activeVenue.ceremonyTitle} tại ${activeVenue.address}.`,
      location: `${activeVenue.sideTitle} — ${activeVenue.address}`,
      startIso: activeVenue.isoStart,
      endIso: activeVenue.isoEnd,
    });
  };

  return (
    <section
      id="schedule"
      className="relative isolate overflow-hidden bg-[#201812] py-24 text-[#FAF7F2] sm:py-28 lg:py-32"
    >
      {/* ====================================== */}
      {/* BACKGROUND */}
      {/* ====================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(#E3C99C 0.7px, transparent 0.7px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div
          className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(223,197,155,0.14), transparent 70%)",
          }}
        />

        <div
          className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(166,91,83,0.12), transparent 70%)",
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9B984]/50 to-transparent" />
      </div>

      {/* ====================================== */}
      {/* MAIN CONTAINER */}
      {/* ====================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
        {/* ====================================== */}
        {/* SECTION HEADER */}
        {/* ====================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#DCC08F]/70" />

            <Sparkles size={15} strokeWidth={1.3} className="text-[#E6C995]" />

            <span className="h-px w-9 bg-[#DCC08F]/70" />
          </div>

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E5CCA3] sm:text-xs">
            The Beginning of Forever
          </p>

          <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-[#FFF8EC] sm:text-4xl lg:text-[3.2rem]">
            {remaining.isPast
              ? "Ngày Trọng Đại Đã Chính Thức Bắt Đầu"
              : "Đếm Ngược Ngày Chung Đôi"}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-[#DDCEB9]/80 sm:text-sm">
            Hai ngày hạnh phúc, hai dấu mốc đáng nhớ, một hành trình yêu thương
            trọn vẹn.
          </p>

          {/* Decorative ornament */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B99A6C]/45" />

            <Heart size={15} className="fill-[#C68A7C] text-[#C68A7C]" />

            <span className="h-px w-12 bg-[#B99A6C]/45" />
          </div>
        </motion.div>

        {/* ====================================== */}
        {/* WEDDING DATE SELECTOR */}
        {/* ====================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mx-auto mt-9 grid w-full max-w-2xl grid-cols-2 gap-3"
        >
          {[
            {
              key: "bride" as const,
              venue: brideVenue,
              label: "Nhà Gái",
              date: "19/12/2026",
            },
            {
              key: "groom" as const,
              venue: groomVenue,
              label: "Nhà Trai",
              date: "20/12/2026",
            },
          ].map((item) => {
            const isActive = selectedSide === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelectedSide(item.key)}
                aria-pressed={isActive}
                className={`relative flex min-w-0 cursor-pointer flex-col items-center overflow-hidden rounded-2xl border px-3 py-5 text-center transition-all duration-300 sm:px-5 sm:py-6 ${
                  isActive
                    ? "border-[#D9B984] bg-gradient-to-br from-[#D9B984]/20 to-[#7D5B3E]/10 shadow-[0_8px_30px_rgba(219,190,144,0.09)]"
                    : "border-[#E6D2B2]/20 bg-[#2A211A]/65 hover:border-[#D9B984]/50"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#F0D4A2] to-transparent" />
                )}

                <span className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#DCC194] sm:text-[10px]">
                  <Heart
                    size={11}
                    className={isActive ? "fill-[#DDBF91] text-[#DDBF91]" : ""}
                  />

                  {item.venue.ceremonyTitle}
                </span>

                <span
                  className={`mt-3 font-display text-xl font-semibold sm:text-2xl ${
                    isActive ? "text-[#FFF4DF]" : "text-[#CDBBA2]"
                  }`}
                >
                  {item.date}
                </span>

                {/* LUNAR DATE UNDER SOLAR DATE */}
                <span className="mt-2 flex max-w-full items-center justify-center gap-1.5 text-[10px] leading-relaxed text-[#D9BE95] sm:text-xs">
                  <Moon size={12} className="shrink-0" />

                  <span className="truncate">{item.venue.lunarDate}</span>
                </span>

                <span
                  className={`mt-3 text-[9px] font-medium uppercase tracking-[0.2em] ${
                    isActive ? "text-[#F0D8B3]" : "text-[#A9957C]"
                  }`}
                >
                  {item.label}
                </span>

                {isActive && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#D9BD92] text-[#342519]">
                    <Check size={12} />
                  </span>
                )}
              </button>
            );
          })}
        </motion.div>

        {/* ====================================== */}
        {/* MAIN CONTENT GRID */}
        {/* ====================================== */}

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* ====================================== */}
          {/* LEFT: LUXURY CALENDAR */}
          {/* ====================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    x: -25,
                  }
            }
            whileInView={
              reduceMotion
                ? undefined
                : {
                    opacity: 1,
                    x: 0,
                  }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative pt-4">
              {/* Calendar rings */}
              <div className="absolute left-9 right-9 top-0 z-20 flex justify-between px-2 sm:left-12 sm:right-12">
                {Array.from({ length: 7 }).map((_, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <span className="h-7 w-2.5 rounded-full border-2 border-[#CBAA75] bg-gradient-to-b from-[#F3E1BE] via-[#A77C49] to-[#6E4F24] shadow-sm" />

                    <span className="-mt-1 h-2 w-2 rounded-full bg-[#5E4530]" />
                  </div>
                ))}
              </div>

              {/* Calendar paper */}
              <div className="relative overflow-hidden rounded-[22px] border border-[#DCC69F] bg-[#FCF8F0] px-5 pb-6 pt-10 text-[#35281E] shadow-[0_25px_65px_rgba(0,0,0,0.35),0_0_30px_rgba(223,197,155,0.1)] sm:px-7 sm:pt-11">
                {/* Paper details */}
                <div className="pointer-events-none absolute inset-[8px] rounded-[16px] border border-[#EDE2D1]" />

                <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[#EAD8BA]/15" />

                {/* Header */}
                <div className="relative flex flex-wrap items-end justify-between gap-3 border-b border-[#E5DAC9] pb-5">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#A08056]">
                      Our Special Days
                    </p>

                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#3E2D22] sm:text-3xl">
                      Tháng 12 · 2026
                    </h3>

                    <p className="mt-1 text-[10px] text-[#A18B72]">
                      December Wedding Calendar
                    </p>
                  </div>

                  <div className="text-right">
                    <Heart
                      size={17}
                      className="ml-auto fill-[#BD7C77] text-[#BD7C77]"
                    />

                    <p className="mt-2 font-script text-lg text-[#A47A51] sm:text-xl">
                      Đờ Dư &amp; Kim Thư
                    </p>
                  </div>
                </div>

                {/* Weekdays */}
                <div className="relative mt-5 grid grid-cols-7 gap-1 text-center">
                  {WEEKDAYS.map((weekday, index) => (
                    <span
                      key={weekday}
                      className={`py-2 text-[10px] font-semibold tracking-wider sm:text-[11px] ${
                        index >= 5 ? "text-[#A44E50]" : "text-[#97764A]"
                      }`}
                    >
                      {weekday}
                    </span>
                  ))}
                </div>

                {/* Calendar days */}
                <div className="relative mt-2 grid grid-cols-7 gap-y-2 text-center">
                  {monthCells.map((cell, index) => {
                    if (!cell.day) {
                      return (
                        <span key={`empty-${index}`} className="h-11 sm:h-12" />
                      );
                    }

                    const isBrideDay = cell.day === 19;
                    const isGroomDay = cell.day === 20;

                    const isWeddingDay = isBrideDay || isGroomDay;

                    const isSelected =
                      (selectedSide === "bride" && isBrideDay) ||
                      (selectedSide === "groom" && isGroomDay);

                    if (isWeddingDay) {
                      return (
                        <button
                          key={cell.isoDate}
                          type="button"
                          onClick={() =>
                            setSelectedSide(isBrideDay ? "bride" : "groom")
                          }
                          aria-label={
                            isBrideDay
                              ? "Ngày 19 tháng 12 năm 2026, Lễ Vu Quy nhà gái"
                              : "Ngày 20 tháng 12 năm 2026, Lễ Tân Hôn nhà trai"
                          }
                          aria-pressed={isSelected}
                          className="group relative flex h-11 cursor-pointer items-center justify-center sm:h-12"
                        >
                          <span
                            className={`absolute flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 sm:h-10 sm:w-10 ${
                              isSelected
                                ? "scale-110 bg-[#C82D3B] shadow-[0_4px_13px_rgba(200,45,59,0.3)]"
                                : "bg-[#C82D3B]/10 group-hover:bg-[#C82D3B]/20"
                            }`}
                          />

                          <Heart
                            size={36}
                            className={`absolute transition-all duration-300 sm:h-10 sm:w-10 ${
                              isSelected
                                ? "fill-[#C82D3B] text-[#C82D3B]"
                                : "fill-[#DDA7A2] text-[#CB7778]"
                            }`}
                          />

                          <span
                            className={`relative z-10 text-xs font-bold tabular-nums ${
                              isSelected ? "text-white" : "text-white"
                            }`}
                          >
                            {cell.day}
                          </span>

                          {isSelected && (
                            <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-[#9A6B3F]" />
                          )}
                        </button>
                      );
                    }

                    return (
                      <span
                        key={cell.isoDate}
                        className={`flex h-11 items-center justify-center rounded-full text-xs font-medium tabular-nums sm:h-12 ${
                          cell.isWeekend ? "text-[#97794F]" : "text-[#524337]"
                        }`}
                      >
                        {cell.day}
                      </span>
                    );
                  })}
                </div>

                {/* Calendar legend with lunar dates */}
                <div className="relative mt-5 space-y-3 border-t border-[#E5DAC9] pt-5">
                  <div className="flex items-start gap-3">
                    <Heart
                      size={16}
                      className="mt-0.5 shrink-0 fill-[#C82D3B] text-[#C82D3B]"
                    />

                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#49372A]">
                        19/12/2026 · Lễ Vu Quy
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-[10px] text-[#9A8064]">
                        <Moon size={11} />
                        {brideVenue.lunarDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart
                      size={16}
                      className="mt-0.5 shrink-0 fill-[#C82D3B] text-[#C82D3B]"
                    />

                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#49372A]">
                        20/12/2026 · Lễ Tân Hôn
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-[10px] text-[#9A8064]">
                        <Moon size={11} />
                        {groomVenue.lunarDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Paper footer */}
                <div className="relative mt-5 flex items-center justify-center gap-2 border-t border-[#E5DAC9] pt-4">
                  <Sparkles size={12} className="text-[#B18A57]" />

                  <span className="font-serif text-[10px] italic tracking-widest text-[#9D8061]">
                    Save These Beautiful Moments
                  </span>

                  <Sparkles size={12} className="text-[#B18A57]" />
                </div>
              </div>

              {/* Paper shadow layers */}
              <div className="pointer-events-none absolute -bottom-2 left-3 right-3 -z-10 h-full rounded-[22px] border border-[#CBAA75]/30 bg-[#D7C5AA]" />

              <div className="pointer-events-none absolute -bottom-4 left-6 right-6 -z-20 h-full rounded-[22px] border border-[#CBAA75]/20 bg-[#AA9274]" />
            </div>
          </motion.div>

          {/* ====================================== */}
          {/* RIGHT: COUNTDOWN + EVENT DETAILS */}
          {/* ====================================== */}

          <div className="min-w-0 lg:col-span-7">
            {/* Selected ceremony details */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedSide}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 12,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 0,
                        y: -8,
                      }
                }
                transition={{
                  duration: 0.3,
                }}
                className="mb-7 rounded-2xl border border-[#DCC093]/30 bg-gradient-to-br from-[#31251C] to-[#261D17] p-5 shadow-[0_12px_35px_rgba(0,0,0,0.13)] sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3C598]">
                    <Sparkles size={13} />
                    {activeVenue.ceremonyTitle}
                  </span>

                  <span className="rounded-full border border-[#D9BC8B]/30 bg-[#D9BC8B]/10 px-3 py-1.5 text-[9px] font-medium uppercase tracking-wider text-[#E9D3B0]">
                    {selectedSide === "bride"
                      ? "Bride's Family"
                      : "Groom's Family"}
                  </span>
                </div>

                {/* Solar date */}
                <div className="mt-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#BDA482]">
                    Ngày dương lịch
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Sun size={20} className="text-[#E7CA99]" />

                    <h3 className="font-display text-3xl font-semibold tracking-wide text-[#FFF4DF] sm:text-4xl">
                      {activeVenue.dateLabel}
                    </h3>
                  </div>
                </div>

                {/* LUNAR DATE DIRECTLY BELOW SOLAR DATE */}
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E3C99B]/20 bg-[#17120E]/35 px-4 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4C797]/30 bg-[#DFC59B]/10">
                    <Moon size={18} className="text-[#E8C995]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#BCA17D]">
                      Ngày âm lịch
                    </p>

                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#F3DFC0] sm:text-base">
                      {activeVenue.lunarDate}
                    </p>
                  </div>
                </div>

                {/* Time and address */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E3C99B]/20 pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Clock
                      size={16}
                      className="mt-0.5 shrink-0 text-[#DAB987]"
                    />

                    <div>
                      <p className="text-[9px] uppercase tracking-[0.16em] text-[#BCA17D]">
                        Thời gian
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-[#F4E5D0]">
                        {activeVenue.timeLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#DAB987]"
                    />

                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.16em] text-[#BCA17D]">
                        Địa điểm
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-[#F4E5D0]">
                        {activeVenue.address}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Countdown introduction */}
            <div className="mb-5 text-center lg:text-left">
              <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#C6A77A]">
                {remaining.isPast
                  ? "Our Beautiful Memories"
                  : "The Big Day Is Coming"}
              </p>

              <h3 className="mt-2 font-display text-2xl font-medium text-[#FFF8EC] sm:text-3xl">
                {remaining.isPast
                  ? "Cùng lưu giữ những kỷ niệm đẹp"
                  : "Thời khắc hạnh phúc đang đến gần"}
              </h3>
            </div>

            {/* Countdown tiles */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {units.map((unit, index) => (
                <motion.div
                  key={unit.key}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 15,
                        }
                  }
                  whileInView={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: 1,
                          y: 0,
                        }
                  }
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                  className="countdown-tile group relative overflow-hidden rounded-2xl border border-[#DCC093]/35 bg-gradient-to-br from-[#382A20] to-[#292019] px-3 py-6 text-center sm:px-4 sm:py-7"
                >
                  <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C998]/70 to-transparent" />

                  <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-14">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${selectedSide}-${unit.value}`}
                        initial={
                          reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 8,
                              }
                        }
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        exit={
                          reduceMotion
                            ? undefined
                            : {
                                opacity: 0,
                                y: -8,
                              }
                        }
                        transition={{
                          duration: 0.18,
                        }}
                        className="font-display block text-4xl font-semibold tabular-nums text-[#F4E1C1] sm:text-5xl"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D7BD95] sm:text-[10px]">
                    {unit.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Countdown footer */}
            <p className="mt-5 text-center text-[10px] leading-relaxed text-[#CBB99F]/75 lg:text-left">
              {remaining.isPast
                ? "Cảm ơn quý khách đã đồng hành cùng ngày vui của chúng tôi."
                : `Đang đếm ngược đến ${activeVenue.ceremonyTitle.toLowerCase()}.`}
            </p>

            {/* Save calendar button */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#DFC59B]/65 bg-gradient-to-r from-[#DFC59B]/10 to-[#DFC59B]/5 px-6 py-3 text-[10px] font-semibold tracking-[0.13em] text-[#F6E8D1] uppercase transition-all duration-300 hover:border-[#DFC59B] hover:bg-[#DFC59B] hover:text-[#251B13] active:scale-[0.98] sm:text-xs"
              >
                <CalendarPlus
                  size={16}
                  className="text-[#E9CA98] transition-colors group-hover:text-[#251B13]"
                />
                Lưu {activeVenue.ceremonyTitle} vào lịch
                <span className="text-[9px] opacity-65">.ICS</span>
              </button>
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* BOTTOM DECORATION */}
        {/* ====================================== */}

        <div className="mt-20 flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#B99A6C]/50" />

            <Heart size={15} className="fill-[#C68A7C] text-[#C68A7C]" />

            <span className="h-px w-10 bg-[#B99A6C]/50" />
          </div>

          <p className="mt-4 font-serif text-xs italic tracking-[0.12em] text-[#D3C1A7] sm:text-sm">
            Two families, one beautiful beginning
          </p>
        </div>
      </div>
    </section>
  );
}

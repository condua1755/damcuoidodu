import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { COUPLE_INFO } from "../data/weddingData";

interface OpeningInvitationProps {
  onOpenComplete: () => void;
  onStartMusic?: () => void;
}
type InvitationPhase = "sealed" | "breaking" | "sliding" | "zooming";

const SPARKLES = [
  { top: "13%", left: "13%", size: 13, duration: 3.2, delay: 0 },
  { top: "20%", left: "84%", size: 10, duration: 3.8, delay: 0.8 },
  { top: "43%", left: "7%", size: 12, duration: 3.5, delay: 1.4 },
  { top: "49%", left: "92%", size: 15, duration: 4.1, delay: 0.4 },
  { top: "76%", left: "16%", size: 11, duration: 3.6, delay: 1.1 },
  { top: "82%", left: "83%", size: 13, duration: 4.2, delay: 1.8 },
  { top: "31%", left: "48%", size: 8, duration: 3.4, delay: 0.6 },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function OpeningInvitation({
  onOpenComplete,
  onStartMusic,
}: OpeningInvitationProps) {
  const [phase, setPhase] = useState<InvitationPhase>("sealed");

  const timersRef = useRef<number[]>([]);
  const openingRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();

  const isFlapOpen = phase === "sliding" || phase === "zooming";
  const isCardSliding = phase === "sliding" || phase === "zooming";
  const isZooming = phase === "zooming";

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, []);

  const handleOpen = () => {
    if (openingRef.current || phase !== "sealed") return;

    openingRef.current = true;

    // Kích hoạt nhạc ngay trong thao tác click của người dùng
    onStartMusic?.();

    const systemReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || systemReducedMotion) {
      onOpenComplete();
      return;
    }

    setPhase("breaking");

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("sliding");
      }, 420),

      window.setTimeout(() => {
        setPhase("zooming");
      }, 1320),

      window.setTimeout(() => {
        onOpenComplete();
      }, 1950),
    );
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{
        opacity: isZooming ? 0 : 1,
        scale: isZooming ? 1.035 : 1,
      }}
      transition={{
        duration: 0.58,
        ease: EASE,
      }}
      className="
        fixed inset-0 z-50
        flex min-h-screen min-h-[100svh]
        items-center justify-center
        overflow-y-auto overflow-x-hidden
        bg-[#1C1412]
        px-4
        py-[max(1.25rem,env(safe-area-inset-top))]
        pb-[max(1.25rem,env(safe-area-inset-bottom))]
        sm:px-6
      "
      role="dialog"
      aria-modal="true"
      aria-label={`Mở thiệp cưới ${COUPLE_INFO.groom.shortName} và ${COUPLE_INFO.bride.shortName}`}
    >
      {/* =====================================================
          BACKGROUND ATMOSPHERE
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 43%,
              rgba(153, 111, 65, 0.25) 0%,
              rgba(91, 60, 42, 0.15) 28%,
              transparent 65%
            ),
            linear-gradient(
              145deg,
              #211714 0%,
              #17110F 48%,
              #261914 100%
            )
          `,
        }}
      />

      {/* Warm golden light at the center */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute left-1/2 top-1/2
          h-[480px] w-[480px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[#D5AD72]/[0.055]
          blur-[90px]
          sm:h-[650px] sm:w-[650px]
        "
      />

      {/* Decorative gold border */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-3 rounded-[1.5rem]
          border border-[#D5B783]/15
          sm:inset-5 sm:rounded-[2rem]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-[18px] rounded-[1.25rem]
          border border-[#D5B783]/[0.06]
          sm:inset-7 sm:rounded-[1.7rem]
        "
      />

      {/* =====================================================
          FLOATING SPARKLES
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {SPARKLES.map((sparkle, index) => (
          <motion.span
            key={index}
            className="absolute block text-[#EBD4A7]"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              width: sparkle.size,
              height: sparkle.size,
            }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.65 }
                : {
                    opacity: [0.25, 0.95, 0.25],
                    scale: [0.78, 1.15, 0.78],
                    rotate: [0, 45, 90],
                  }
            }
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-full w-full drop-shadow-[0_0_8px_rgba(235,212,167,0.65)]"
            >
              <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
            </svg>
          </motion.span>
        ))}
      </div>

      {/* =====================================================
          CORNER ORNAMENTS
      ====================================================== */}

      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="
          pointer-events-none absolute left-0 top-0
          h-36 w-36 text-[#D7B987]/25
          sm:h-60 sm:w-60
          lg:h-72 lg:w-72
        "
      >
        <path
          d="M8 220C30 151 77 82 177 36"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M22 171C58 125 91 109 142 104"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M60 112C48 75 65 45 95 24"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M100 81C123 53 155 46 191 51"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M135 57C148 28 174 12 211 10"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="177" cy="36" r="3" fill="currentColor" />
        <circle cx="95" cy="24" r="3" fill="currentColor" />
        <circle cx="191" cy="51" r="2.5" fill="currentColor" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="
          pointer-events-none absolute bottom-0 right-0
          h-36 w-36 rotate-180 text-[#D7B987]/25
          sm:h-60 sm:w-60
          lg:h-72 lg:w-72
        "
      >
        <path
          d="M8 220C30 151 77 82 177 36"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M22 171C58 125 91 109 142 104"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M60 112C48 75 65 45 95 24"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M100 81C123 53 155 46 191 51"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M135 57C148 28 174 12 211 10"
          stroke="currentColor"
          strokeWidth="0.9"
        />
      </svg>

      {/* =====================================================
          MAIN INVITATION CONTENT
      ====================================================== */}

      <div className="relative z-10 flex w-full max-w-[520px] flex-col items-center">
        {/* Top typography */}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{
            opacity: isZooming ? 0 : 1,
            y: isZooming ? -8 : 0,
          }}
          transition={{
            duration: 0.7,
            ease: EASE,
          }}
          className="mb-7 flex flex-col items-center text-center sm:mb-9"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C9A878]/60 sm:w-12" />
            <Sparkles className="h-3.5 w-3.5 text-[#E5C894]" />
            <span className="h-px w-8 bg-[#C9A878]/60 sm:w-12" />
          </div>

          <p
            className="
              text-[10px] font-medium uppercase
              tracking-[0.34em] text-[#DCC49D]
              sm:text-xs sm:tracking-[0.42em]
            "
          >
            Trân trọng kính mời
          </p>

          <p className="mt-2 text-[10px] tracking-[0.15em] text-[#B9A58A]/75 sm:text-xs">
            WEDDING INVITATION
          </p>
        </motion.div>

        {/* =================================================
            ENVELOPE STAGE
        ================================================== */}

        <motion.div
          animate={{
            y: isCardSliding ? 15 : 0,
            scale: isZooming ? 1.045 : 1,
          }}
          transition={{
            duration: 0.8,
            ease: EASE,
          }}
          className="relative w-full"
        >
          {/* Golden ambient shadow */}

          <div
            aria-hidden="true"
            className="
              absolute -inset-5 rounded-[2rem]
              bg-[#D5B783]/10
              blur-2xl
              sm:-inset-8
            "
          />

          {/* Envelope */}

          <div
            className="
              relative isolate
              aspect-[1.46/1] w-full
              rounded-[1.15rem]
              [perspective:1400px]
            "
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* ---------------------------------------------
                Envelope back
            ---------------------------------------------- */}

            <div
              className="
                absolute inset-0 z-0
                overflow-hidden rounded-[1.15rem]
                border border-[#D5B783]/70
                bg-gradient-to-br
                from-[#F6EDDD]
                via-[#E9D9BF]
                to-[#C5A77D]
                shadow-[0_30px_75px_rgba(0,0,0,0.48)]
              "
            >
              <div
                aria-hidden="true"
                className="
                  absolute inset-[7px]
                  rounded-[0.85rem]
                  border border-white/35
                "
              />
            </div>

            {/* ---------------------------------------------
                Invitation card inside envelope
            ---------------------------------------------- */}

            <motion.div
              animate={{
                y: isCardSliding ? "-42%" : "0%",
                scale: isCardSliding ? 1 : 0.96,
              }}
              transition={{
                duration: 0.85,
                ease: EASE,
              }}
              className="
                absolute inset-x-[5%] top-[4%] bottom-[5%]
                z-10 flex items-center justify-center
                rounded-[0.8rem]
                border border-[#C6A36E]/70
                bg-[#FFFCF6]
                p-2
                shadow-[0_8px_24px_rgba(68,47,27,0.16)]
                sm:p-3
              "
            >
              <div
                className="
                  flex h-full w-full
                  flex-col items-center justify-center
                  border border-[#D7BE95]/65
                  px-2 py-3 text-center
                  sm:px-5 sm:py-4
                "
              >
                <span
                  className="
                    text-[9px] font-medium uppercase
                    tracking-[0.3em] text-[#947347]
                    sm:text-[11px]
                  "
                >
                  Save the date
                </span>

                <div className="my-1.5 flex items-center gap-2 sm:my-2">
                  <span className="h-px w-5 bg-[#C5A16E]/70 sm:w-8" />
                  <span className="text-[9px] text-[#B08B58]">✦</span>
                  <span className="h-px w-5 bg-[#C5A16E]/70 sm:w-8" />
                </div>

                <h1
                  className="
                    font-script
                    text-[clamp(1.8rem,7vw,3.2rem)]
                    leading-tight
                    text-[#372820]
                  "
                >
                  {COUPLE_INFO.groom.shortName}
                  <span className="mx-1.5 text-[#A67B4C]">&</span>
                  {COUPLE_INFO.bride.shortName}
                </h1>

                <p
                  className="
                    font-display mt-1
                    text-[clamp(0.58rem,2vw,0.82rem)]
                    tracking-[0.14em]
                    text-[#776451]
                  "
                >
                  {COUPLE_INFO.displayDateRange}
                </p>

                <p
                  className="
                    mt-2 text-[9px]
                    tracking-[0.04em]
                    text-[#957B5A]
                    sm:mt-3 sm:text-[11px]
                  "
                >
                  Trân trọng kính mời quý khách đến chung vui
                </p>
              </div>
            </motion.div>

            {/* ---------------------------------------------
                Front envelope pocket
            ---------------------------------------------- */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0 z-20
                overflow-hidden rounded-[1.15rem]
                border border-[#D1B58B]/65
              "
            >
              {/* Left fold */}

              <div
                className="absolute inset-0 bg-[#F4EBDD]"
                style={{
                  clipPath: "polygon(0 0, 50% 53%, 0 100%)",
                  filter: "drop-shadow(2px 0 3px rgba(76,53,32,0.08))",
                }}
              />

              {/* Right fold */}

              <div
                className="absolute inset-0 bg-[#EDE0CC]"
                style={{
                  clipPath: "polygon(100% 0, 50% 53%, 100% 100%)",
                  filter: "drop-shadow(-2px 0 3px rgba(76,53,32,0.07))",
                }}
              />

              {/* Bottom fold */}

              <div
                className="absolute inset-0 bg-gradient-to-b from-[#F8F1E5] to-[#E8D8BF]"
                style={{
                  clipPath: "polygon(0 100%, 50% 46%, 100% 100%)",
                  filter: "drop-shadow(0 -3px 8px rgba(58,42,26,0.1))",
                }}
              />

              {/* Gold edge */}

              <div
                className="
                  absolute inset-[9px]
                  rounded-[0.8rem]
                  border border-[#C3A16E]/40
                "
              />

              {/* Subtle light sweep */}

              <motion.div
                className="
                  absolute inset-y-0 left-[-45%] w-[35%]
                  -skew-x-[20deg]
                  bg-gradient-to-r
                  from-transparent via-white/35 to-transparent
                "
                animate={
                  prefersReducedMotion ? { opacity: 0 } : { x: ["0%", "470%"] }
                }
                transition={{
                  duration: 5.5,
                  delay: 0.6,
                  repeat: prefersReducedMotion ? 0 : Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* ---------------------------------------------
                Envelope name typography
            ---------------------------------------------- */}

            <motion.div
              animate={{
                opacity: isFlapOpen ? 0 : 1,
                y: isFlapOpen ? 5 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="
                pointer-events-none absolute
                inset-x-0 bottom-[8%] z-30
                flex flex-col items-center
                text-center
              "
            >
              <p
                className="
                  font-script
                  text-[clamp(1.55rem,6vw,2.55rem)]
                  leading-tight text-[#453329]
                  drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]
                "
              >
                {COUPLE_INFO.groom.shortName}
                <span className="mx-1 text-[#9D764B]">&</span>
                {COUPLE_INFO.bride.shortName}
              </p>

              <div className="mt-1 flex items-center gap-2">
                <span className="h-px w-5 bg-[#A98759]/60" />
                <p
                  className="
                    text-[8px] font-medium uppercase
                    tracking-[0.2em] text-[#8F7049]
                    sm:text-[10px] sm:tracking-[0.27em]
                  "
                >
                  {COUPLE_INFO.displayDateRange}
                </p>
                <span className="h-px w-5 bg-[#A98759]/60" />
              </div>
            </motion.div>

            {/* ---------------------------------------------
                Top envelope flap
            ---------------------------------------------- */}

            <motion.div
              initial={{ rotateX: 0 }}
              animate={{
                rotateX: isFlapOpen ? -178 : 0,
              }}
              transition={{
                duration: 0.72,
                ease: EASE,
              }}
              style={{
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
                zIndex: isFlapOpen ? 5 : 30,
              }}
              className="
                pointer-events-none absolute
                inset-x-0 top-0 h-[57%]
              "
            >
              <div
                className="
                  backface-hidden absolute inset-0
                  rounded-t-[1.15rem]
                  border-x border-t border-[#D4B98D]/70
                  bg-gradient-to-br
                  from-[#FBF6EC] via-[#F3E9D8] to-[#E6D5B8]
                "
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  backfaceVisibility: "hidden",
                  filter: "drop-shadow(0 7px 10px rgba(55,39,24,0.13))",
                }}
              >
                <div
                  className="
                    absolute inset-2
                    border-t border-[#C4A16D]/45
                  "
                  style={{
                    clipPath: "polygon(2% 3%, 98% 3%, 50% 94%)",
                  }}
                />
              </div>
            </motion.div>

            {/* ---------------------------------------------
                Wax seal
            ---------------------------------------------- */}

            <AnimatePresence>
              {(phase === "sealed" || phase === "breaking") && (
                <div
                  className="
                    absolute left-1/2 top-[49%] z-40
                    -translate-x-1/2 -translate-y-1/2
                  "
                >
                  <motion.button
                    type="button"
                    onClick={handleOpen}
                    aria-label="Nhấn để mở phong bì thiệp cưới"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={
                      phase === "breaking"
                        ? {
                            scale: 1.3,
                            opacity: 0,
                            rotate: 20,
                          }
                        : {
                            scale: 1,
                            opacity: 1,
                            rotate: 0,
                          }
                    }
                    whileHover={
                      phase === "sealed" && !prefersReducedMotion
                        ? { scale: 1.07, rotate: -3 }
                        : undefined
                    }
                    whileTap={{ scale: 0.94 }}
                    transition={{
                      duration: 0.38,
                      ease: EASE,
                    }}
                    className="
                      group relative grid
                      h-[65px] w-[65px]
                      place-items-center rounded-full
                      border-[2px] border-[#E5C99C]/85
                      bg-[radial-gradient(circle_at_32%_25%,#B9514D_0%,#8E292B_55%,#672021_100%)]
                      shadow-[0_9px_24px_rgba(57,17,17,0.48),inset_0_1px_5px_rgba(255,255,255,0.2)]
                      outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#EBD4A7]
                      focus-visible:ring-offset-4
                      focus-visible:ring-offset-[#201713]
                      sm:h-[76px] sm:w-[76px]
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="
                        absolute inset-[5px]
                        rounded-full border border-[#F2DDBA]/45
                      "
                    />

                    <span
                      aria-hidden="true"
                      className="
                        absolute inset-[10px]
                        rounded-full border border-[#F2DDBA]/25
                      "
                    />

                    <span
                      className="
                        font-display relative z-10
                        text-[13px] font-semibold
                        tracking-[0.13em]
                        text-[#F9EBD2]
                        sm:text-sm
                      "
                    >
                      {COUPLE_INFO.monogram}
                    </span>

                    {/* Tiny highlight */}

                    <span
                      aria-hidden="true"
                      className="
                        absolute right-[15px] top-[12px]
                        h-2 w-2 rounded-full
                        bg-white/35 blur-[1px]
                      "
                    />
                  </motion.button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* =================================================
            OPEN INVITATION BUTTON
        ================================================== */}

        <motion.div
          animate={{
            opacity: phase === "sealed" ? 1 : 0,
            y: phase === "sealed" ? 0 : 12,
          }}
          transition={{ duration: 0.35, ease: EASE }}
          className="
            mt-8 flex w-full flex-col
            items-center gap-3
            sm:mt-10
          "
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={phase !== "sealed"}
            whileHover={
              phase === "sealed" && !prefersReducedMotion
                ? { y: -2, scale: 1.025 }
                : undefined
            }
            whileTap={{ scale: 0.98 }}
            className="
              group relative inline-flex
              min-h-[48px] items-center justify-center
              gap-3 overflow-hidden
              rounded-full
              border border-[#E5C99C]/70
              bg-gradient-to-r
              from-[#D8BC8C] via-[#F0DDB8] to-[#C9A575]
              px-8 py-3.5
              text-[10px] font-semibold uppercase
              tracking-[0.2em] text-[#38271B]
              shadow-[0_10px_30px_rgba(0,0,0,0.24)]
              transition-shadow duration-300
              hover:shadow-[0_14px_35px_rgba(194,157,103,0.2)]
              disabled:cursor-not-allowed
              sm:px-10 sm:text-[11px]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#E5C99C]
            "
          >
            <span
              aria-hidden="true"
              className="
                absolute inset-0 -translate-x-full
                bg-gradient-to-r
                from-transparent via-white/35 to-transparent
                transition-transform duration-700
                group-hover:translate-x-full
              "
            />

            <Sparkles className="relative z-10 h-4 w-4" />

            <span className="relative z-10 whitespace-nowrap">
              Mở thiệp cưới
            </span>

            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          <p
            className="
              text-center text-[10px]
              tracking-[0.04em]
              text-[#D3C1A4]/65
              sm:text-xs
            "
          >
            Chạm vào con dấu sáp hoặc nút bên trên để mở thiệp
          </p>
        </motion.div>

        {/* =================================================
            FOOTER
        ================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isZooming ? 0 : 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="
            mt-8 flex items-center gap-3
            text-center sm:mt-10
          "
        >
          <span className="h-px w-7 bg-[#C5A16E]/40" />

          <span
            className="
              font-display text-[9px]
              tracking-[0.2em] text-[#C8AD83]/70
              sm:text-[10px] sm:tracking-[0.28em]
            "
          >
            WITH LOVE & GRATITUDE
          </span>

          <span className="h-px w-7 bg-[#C5A16E]/40" />
        </motion.div>
      </div>
    </motion.div>
  );
}

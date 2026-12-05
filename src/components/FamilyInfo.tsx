import { useReducedMotion, motion } from "motion/react";
import {
  CalendarDays,
  MapPin,
  Heart,
  Sparkles,
  Flower2,
  MoonStar,
  Sun,
  Crown,
} from "lucide-react";

import { COUPLE_INFO } from "../data/weddingData";
import { SectionHeading } from "./SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FamilyInfo() {
  const prefersReducedMotion = useReducedMotion();

  const families = [
    {
      id: "bride-family",
      label: "Gia Đình Nhà Gái",
      ceremony: "Lễ Vu Quy",
      parents: COUPLE_INFO.bride.parents,
      childRole: "Trưởng nữ",
      childName: COUPLE_INFO.bride.fullName,

      number: "01",
      sideLabel: "THE BRIDE'S FAMILY",

      solarDate: "19/12/2026",
      lunarDate: "11/11",
      lunarCaption: "Ngày 11 tháng 11 năm Bính Ngọ",
    },
    {
      id: "groom-family",
      label: "Gia Đình Nhà Trai",
      ceremony: "Lễ Tân Hôn",
      parents: COUPLE_INFO.groom.parents,
      childRole: "Trưởng nam",
      childName: COUPLE_INFO.groom.fullName,

      number: "02",
      sideLabel: "THE GROOM'S FAMILY",

      solarDate: "20/12/2026",
      lunarDate: "12/11",
      lunarCaption: "Ngày 12 tháng 11 năm Bính Ngọ",
    },
  ];

  return (
    <section
      id="family"
      className="
        relative isolate overflow-hidden
        bg-[#F8F5EF]
        py-20 sm:py-24 lg:py-28
      "
    >
      {/* ==================================================
          BACKGROUND
      ================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="
            absolute -left-44 -top-32
            h-[430px] w-[430px] rounded-full
            bg-[#DCC39B]/20 blur-[100px]
          "
        />

        <div
          className="
            absolute -bottom-40 -right-40
            h-[480px] w-[480px] rounded-full
            bg-[#A36D60]/[0.09] blur-[110px]
          "
        />

        <div
          className="
            absolute inset-0 opacity-[0.035]
            [background-image:radial-gradient(#806143_0.7px,transparent_0.7px)]
            [background-size:22px_22px]
          "
        />

        <div
          className="
            absolute left-1/2 top-0
            h-36 w-px -translate-x-1/2
            bg-gradient-to-b
            from-transparent via-[#C4A16D]/50 to-transparent
          "
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ==================================================
            SECTION HEADING
        ================================================== */}

        <SectionHeading
          kicker="Song Hỷ Lâm Môn"
          title="Trân Trọng Báo Tin"
          subtitle="Hai gia đình trân trọng kính báo và hân hoan đón tiếp quý khách đến chung vui trong ngày trọng đại."
        />

        {/* Decorative title ornament */}

        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A16E]" />
          <Flower2 size={19} strokeWidth={1.2} className="text-[#AF8959]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A16E]" />
        </div>

        {/* ==================================================
            FAMILY CARDS
        ================================================== */}

        <div
          className="
          relative mt-12 grid grid-cols-1
          gap-7 md:mt-16 md:grid-cols-2 md:gap-8
          lg:gap-10
        "
        >
          {families.map((family, index) => (
            <motion.article
              key={family.id}
              initial={
                prefersReducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 30,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.12,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.8,
                delay: prefersReducedMotion ? 0 : index * 0.13,
                ease: EASE,
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -5,
                      transition: { duration: 0.3 },
                    }
              }
              className="group relative h-full"
            >
              {/* Outer card */}

              <div
                className="
                  relative flex h-full flex-col
                  overflow-hidden rounded-[25px]
                  border border-[#E4D6C1]
                  bg-[#FFFCF7]
                  shadow-[0_12px_45px_rgba(83,61,36,0.065)]
                  transition-all duration-500
                  group-hover:border-[#C7A36D]/80
                  group-hover:shadow-[0_24px_60px_rgba(83,61,36,0.12)]
                  sm:rounded-[30px]
                "
              >
                {/* Top background decoration */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-x-0 top-0
                    h-56
                    bg-gradient-to-b
                    from-[#F0E5D3]/65 via-[#FAF5EC]/35 to-transparent
                  "
                />

                {/* Decorative circles */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-20 -top-24 h-64 w-64
                    rounded-full border border-[#D4BD98]/35
                    transition-transform duration-700
                    group-hover:scale-110
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-12 -top-16 h-48 w-48
                    rounded-full border border-[#D4BD98]/25
                  "
                />

                {/* Inner frame */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    inset-[9px] rounded-[19px]
                    border border-[#EDE3D5]
                    sm:inset-[12px] sm:rounded-[23px]
                  "
                />

                {/* Card content */}

                <div
                  className="
                  relative z-10 flex h-full flex-col
                  items-center px-6 pb-8 pt-9
                  text-center sm:px-9 sm:pb-10 sm:pt-11
                "
                >
                  {/* Number */}

                  <div className="flex items-center gap-3">
                    <span className="h-px w-9 bg-[#C9AB7C]" />

                    <span
                      className="
                      font-serif text-[11px]
                      tracking-[0.3em] text-[#A38359]
                    "
                    >
                      {family.number}
                    </span>

                    <span className="h-px w-9 bg-[#C9AB7C]" />
                  </div>

                  {/* Family label */}

                  <p
                    className="
                    mt-5 text-[9px] font-medium
                    uppercase tracking-[0.3em]
                    text-[#B0926A]
                    sm:text-[10px]
                  "
                  >
                    {family.sideLabel}
                  </p>

                  {/* Ceremony badge */}

                  <div
                    className="
                    mt-4 inline-flex items-center
                    gap-2 rounded-full
                    border border-[#E4D3B5]
                    bg-gradient-to-r
                    from-[#F8F0E3] to-[#F4E9D8]
                    px-4 py-2
                  "
                  >
                    <Sparkles
                      size={13}
                      strokeWidth={1.5}
                      className="text-[#A77E4C]"
                    />

                    <span
                      className="
                      text-[10px] font-semibold
                      uppercase tracking-[0.18em]
                      text-[#916D43]
                    "
                    >
                      {family.ceremony}
                    </span>
                  </div>

                  {/* Family title */}

                  <h3
                    className="
                    mt-5 font-serif font-medium
                    text-[25px] leading-tight
                    tracking-wide text-[#513831]
                    sm:text-[29px]
                  "
                  >
                    {family.label}
                  </h3>

                  <p
                    className="
                    mt-2 text-[10px]
                    uppercase tracking-[0.23em]
                    text-[#A88D6B]
                  "
                  >
                    Trân trọng kính mời
                  </p>

                  {/* Ornament */}

                  <div className="my-6 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#E1D2BC]" />

                    <Flower2
                      size={21}
                      strokeWidth={1.25}
                      className="text-[#B28B5F]"
                    />

                    <span className="h-px w-8 bg-[#E1D2BC]" />
                  </div>

                  {/* Parents information */}

                  <div className="flex min-h-[76px] flex-col justify-center gap-2">
                    <p
                      className="
                      font-serif text-[18px]
                      font-medium leading-relaxed
                      text-[#392C25] sm:text-[20px]
                    "
                    >
                      {family.parents.father}
                    </p>

                    <p
                      className="
                      font-serif text-[18px]
                      font-medium leading-relaxed
                      text-[#392C25] sm:text-[20px]
                    "
                    >
                      {family.parents.mother}
                    </p>
                  </div>

                  {/* Address */}

                  <div
                    className="
                    mt-6 flex w-full items-start
                    gap-3 rounded-2xl
                    border border-[#EDE3D5]
                    bg-[#FAF7F1]
                    px-4 py-4 text-left
                    transition-colors duration-300
                    group-hover:border-[#DDC7A5]
                  "
                  >
                    <div
                      className="
                      flex h-8 w-8 shrink-0
                      items-center justify-center
                      rounded-full border border-[#E5D5BC]
                      bg-[#F4EBDD]
                    "
                    >
                      <MapPin
                        size={15}
                        strokeWidth={1.6}
                        className="text-[#9E774C]"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="
                        mb-1 text-[9px] font-semibold
                        uppercase tracking-[0.17em]
                        text-[#A48A68]
                      "
                      >
                        Địa điểm tổ chức
                      </p>

                      <p
                        className="
                        break-words text-xs leading-relaxed
                        text-[#766657] sm:text-[13px]
                      "
                      >
                        {family.parents.address}
                      </p>
                    </div>
                  </div>

                  {/* =================================================
                      SOLAR & LUNAR DATE
                  ================================================== */}

                  <div
                    className="
                    mt-5 grid w-full grid-cols-2
                    gap-2.5 sm:gap-3
                  "
                  >
                    {/* Solar date */}

                    <div
                      className="
                      relative flex min-w-0 flex-col
                      items-center justify-center
                      overflow-hidden rounded-2xl
                      border border-[#E6D8C3]
                      bg-gradient-to-b
                      from-[#FBF7F0] to-[#F5EBDD]
                      px-2 py-4
                    "
                    >
                      <div
                        className="
                        mb-2 flex h-8 w-8
                        items-center justify-center
                        rounded-full border border-[#E5D4B6]
                        bg-white/60
                      "
                      >
                        <Sun
                          size={16}
                          strokeWidth={1.5}
                          className="text-[#A47C4A]"
                        />
                      </div>

                      <p
                        className="
                        text-[9px] font-semibold
                        uppercase tracking-[0.15em]
                        text-[#9D805B]
                      "
                      >
                        Dương lịch
                      </p>

                      <p
                        className="
                        mt-2 font-serif
                        text-[19px] font-semibold
                        tracking-wide text-[#594233]
                        sm:text-[22px]
                      "
                      >
                        {family.solarDate}
                      </p>

                      <p
                        className="
                        mt-1 text-[9px]
                        tracking-wide text-[#9B846A]
                        sm:text-[10px]
                      "
                      >
                        {index === 0 ? "Thứ Bảy" : "Chủ Nhật"}
                      </p>
                    </div>

                    {/* Lunar date */}

                    <div
                      className="
                      relative flex min-w-0 flex-col
                      items-center justify-center
                      overflow-hidden rounded-2xl
                      border border-[#DCC49E]
                      bg-gradient-to-b
                      from-[#F5EAD7] to-[#EEDFC6]
                      px-2 py-4
                    "
                    >
                      <div
                        className="
                        mb-2 flex h-8 w-8
                        items-center justify-center
                        rounded-full border border-[#D9C19A]
                        bg-white/50
                      "
                      >
                        <MoonStar
                          size={16}
                          strokeWidth={1.5}
                          className="text-[#987142]"
                        />
                      </div>

                      <p
                        className="
                        text-[9px] font-semibold
                        uppercase tracking-[0.15em]
                        text-[#967447]
                      "
                      >
                        Âm lịch
                      </p>

                      <p
                        className="
                        mt-2 font-serif
                        text-[23px] font-semibold
                        tracking-wide text-[#65472F]
                        sm:text-[27px]
                      "
                      >
                        {family.lunarDate}
                      </p>

                      <p
                        className="
                        mt-1 text-[9px]
                        leading-relaxed text-[#967A56]
                        sm:text-[10px]
                      "
                      >
                        Tháng 11 năm Bính Ngọ
                      </p>
                    </div>
                  </div>

                  {/* Detailed lunar information */}

                  <p
                    className="
                    mt-3 text-[10px]
                    italic tracking-wide text-[#9B8469]
                  "
                  >
                    {family.lunarCaption}
                  </p>

                  {/* Divider */}

                  <div
                    className="
                    my-7 flex w-full items-center gap-3
                  "
                  >
                    <span
                      className="
                      h-px flex-1
                      bg-gradient-to-r
                      from-transparent to-[#D9C5A5]
                    "
                    />

                    <Heart
                      size={14}
                      strokeWidth={1.4}
                      className="fill-[#A76D60] text-[#A76D60]"
                    />

                    <span
                      className="
                      h-px flex-1
                      bg-gradient-to-l
                      from-transparent to-[#D9C5A5]
                    "
                    />
                  </div>

                  {/* Child information */}

                  <div className="mt-auto flex flex-col items-center">
                    <div
                      className="
                      mb-2 flex items-center gap-2
                    "
                    >
                      <Crown
                        size={13}
                        strokeWidth={1.4}
                        className="text-[#AC8756]"
                      />

                      <p
                        className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.23em]
                        text-[#A48A66]
                      "
                      >
                        {family.childRole}
                      </p>
                    </div>

                    <h4
                      className="
                      font-serif text-[27px]
                      font-semibold leading-tight
                      text-[#794A43]
                      sm:text-[32px]
                    "
                    >
                      {family.childName}
                    </h4>

                    <p
                      className="
                      mt-2 font-serif text-[11px]
                      italic tracking-[0.1em]
                      text-[#A88D72]
                    "
                    >
                      With love &amp; gratitude
                    </p>
                  </div>
                </div>

                {/* Bottom corner decorations */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    bottom-0 left-0 h-24 w-24
                    rounded-tr-full
                    bg-gradient-to-tr
                    from-[#E9D8B9]/35 to-transparent
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    bottom-0 right-0 h-24 w-24
                    rounded-tl-full
                    bg-gradient-to-tl
                    from-[#E9D8B9]/35 to-transparent
                  "
                />

                {/* Small top corner ornament */}

                <div
                  className="
                  pointer-events-none absolute
                  right-7 top-7 text-[#B99A6C]/35
                "
                >
                  <Flower2 size={25} strokeWidth={0.8} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ==================================================
            CLOSING MESSAGE
        ================================================== */}

        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 18,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: EASE,
          }}
          className="
            mx-auto mt-14 flex max-w-2xl
            flex-col items-center text-center
            sm:mt-16
          "
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9AA7C]" />

            <Heart
              size={16}
              strokeWidth={1.3}
              className="fill-[#A76D60] text-[#A76D60]"
            />

            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9AA7C]" />
          </div>

          <p
            className="
            max-w-xl font-serif
            text-[14px] italic leading-8
            text-[#887663]
            sm:text-base sm:leading-9
          "
          >
            Sự hiện diện cùng những lời chúc phúc tốt đẹp của quý khách chính là
            niềm vinh hạnh và hạnh phúc lớn lao đối với gia đình chúng tôi.
          </p>

          <div
            className="
            mt-5 flex items-center gap-2
            text-[9px] font-medium
            uppercase tracking-[0.28em]
            text-[#B09671]
          "
          >
            <Sparkles size={12} />
            Trân trọng kính mời
            <Sparkles size={12} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

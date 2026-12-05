import { motion } from "motion/react";
import { COUPLE_INFO } from "../data/weddingData";
import { SectionHeading } from "./SectionHeading";
import { SafeImage } from "./SafeImage";

export function BrideGroom() {
  const profiles = [
    {
      key: "groom",
      person: COUPLE_INFO.groom,
      initialX: 28,
      delay: 0.25,
    },
    {
      key: "bride",
      person: COUPLE_INFO.bride,
      initialX: -28,
      delay: 0.1,
    },
  ];

  return (
    <section id="couple" className="bg-[#F3EDE3] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Nhân Vật Chính"
          title="Cô Dâu & Chú Rể"
          subtitle="Hai tâm hồn đồng điệu cùng chung nhịp đập, viết tiếp trang mới của cuộc đời dưới sự chúc phúc của gia đình và bạn bè."
        />

        <div className="relative mt-14 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:gap-14">
          {/* Decorative SVG line connecting the couple on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 40"
            fill="none"
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden h-10 w-24 -translate-x-1/2 -translate-y-1/2 text-[#B08850] md:block"
          >
            <motion.path
              d="M6 20C32 4 88 36 114 20"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.75 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>

          {profiles.map(({ key, person, initialX, delay }) => (
            <motion.article
              key={key}
              initial={{ opacity: 0, x: initialX, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
              className="wedding-card group flex flex-col overflow-hidden p-4 sm:p-5"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#EAE0D0]">
                <SafeImage
                  src={person.portrait}
                  alt={`${person.title} ${person.fullName}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1713]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-[#FAF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-script text-3xl">{person.shortName}</p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: delay + 0.15 }}
                className="flex flex-1 flex-col justify-between pt-6 pb-2 text-center"
              >
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#8A6533] uppercase">
                    {person.title}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#2A221B] sm:text-3xl">
                    {person.fullName}
                  </h3>
                  <p className="font-script mt-1 text-3xl text-[#B08850]">
                    {person.shortName}
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6C5F53]">
                    {person.roleDesc}
                  </p>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

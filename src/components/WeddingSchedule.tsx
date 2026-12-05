import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { Camera, HeartHandshake, Music, Sun, Utensils } from 'lucide-react';
import { WEDDING_TIMELINE, TimelineItem } from '../data/weddingData';
import { SectionHeading } from './SectionHeading';

function TimelineIcon({ type }: { type: TimelineItem['icon'] }) {
  switch (type) {
    case 'sun':
      return <Sun className="h-4 w-4" strokeWidth={1.6} />;
    case 'camera':
      return <Camera className="h-4 w-4" strokeWidth={1.6} />;
    case 'rings':
      return <HeartHandshake className="h-4 w-4" strokeWidth={1.6} />;
    case 'utensils':
      return <Utensils className="h-4 w-4" strokeWidth={1.6} />;
    case 'music':
      return <Music className="h-4 w-4" strokeWidth={1.6} />;
  }
}

export function WeddingSchedule() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  return (
    <section id="schedule" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          kicker="Chương Trình Hôn Lễ"
          title="Lịch Trình Ngày Cưới"
          subtitle="Mỗi khung giờ là một kỷ niệm trọn vẹn mà Kim Thư & Đặng Đờ Dư hân hạnh chia sẻ cùng Quý khách."
        />

        <div ref={containerRef} className="relative mt-16">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-[#E5DAC9] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-drawn champagne line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-5 w-px bg-[#B08850] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-12">
            {WEDDING_TIMELINE.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 items-center gap-4 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Center / left milestone icon node */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-1 left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A36E] bg-[#FAF7F2] text-[#8A6533] shadow-sm md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <TimelineIcon type={item.icon} />
                  </motion.div>

                  {/* Left column */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -26 : 26 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className={`${
                      isLeft
                        ? 'md:col-start-1 md:text-right'
                        : 'md:col-start-2 md:text-left'
                    }`}
                  >
                    <div className="wedding-card p-6 transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[11px] font-medium tracking-[0.16em] text-[#8A6533] uppercase">
                        {item.dayLabel}
                      </p>
                      <span className="font-editorial mt-1 block text-lg font-semibold tabular-nums text-[#2A221B]">
                        {item.time}
                      </span>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[#2A221B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-wider text-[#8A6533] uppercase">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#6C5F53]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

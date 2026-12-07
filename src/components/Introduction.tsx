import { motion } from "motion/react";
import { COUPLE_INFO } from "../data/weddingData";

export function Introduction() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, filter: "blur(8px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.26em] text-[#8A6533] uppercase">
            Lời Ngỏ Trân Trọng
          </p>
          <h2 className="font-display mt-4 text-3xl font-normal italic leading-snug text-[#2A221B] text-balance sm:text-4xl">
            “Hạnh phúc không phải là điểm đến, mà là hành trình ta chọn nắm tay
            nhau đi qua từng mùa nắng mưa.”
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-[#6C5F53] sm:text-base">
            Sau nhiều năm cùng viết nên những kỷ niệm tuyệt vời,{" "}
            {COUPLE_INFO.groom.shortName} và {COUPLE_INFO.bride.shortName} trân
            trọng kính mời gia đình, người thân và những người bạn quý mến đến
            tham dự bữa tiệc chung vui, chứng kiến giây phút hai đứa chính thức
            về chung một nhà.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

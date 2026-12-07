import { COUPLE_INFO } from "../data/weddingData";

export function Footer() {
  return (
    <footer className="border-t border-[#E5DAC9] bg-[#FAF7F2] py-10 text-center text-xs text-[#6C5F53]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="font-display text-lg font-medium text-[#2A221B]">
          {COUPLE_INFO.groom.shortName} &amp; {COUPLE_INFO.bride.shortName}
        </p>
        <p className="mt-1.5">
          {COUPLE_INFO.displayDateRange} · Tư gia Nhà Gái &amp; Tư gia Nhà Trai
        </p>
        <p className="mt-3 text-[11px] text-[#8A7B6D]">
          Trân trọng đón tiếp · {COUPLE_INFO.hashtag}
        </p>
      </div>
    </footer>
  );
}

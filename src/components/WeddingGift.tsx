import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Copy, QrCode, X, ExternalLink } from "lucide-react";
import { BANK_GIFTS, BankGiftInfo } from "../data/weddingData";
import { copyToClipboard } from "../utils/clipboard";
import { SectionHeading } from "./SectionHeading";

interface WeddingGiftProps {
  onToast: (message: string) => void;
}

function DeterministicQrGraphic({ seed }: { seed: string }) {
  const cells = 21;
  const grid: boolean[] = [];

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const inTopLeft = r < 7 && c < 7;
      const inTopRight = r < 7 && c >= cells - 7;
      const inBottomLeft = r >= cells - 7 && c < 7;

      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r < 7 ? r : r - (cells - 7);
        const lc = c < 7 ? c : c - (cells - 7);
        const isOuter = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const isInner = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        grid.push(isOuter || isInner);
      } else if (
        (r === 7 && c < 8) ||
        (c === 7 && r < 8) ||
        (r === 7 && c >= cells - 8) ||
        (c === cells - 8 && r < 8) ||
        (r === cells - 8 && c < 8) ||
        (c === 7 && r >= cells - 8)
      ) {
        grid.push(false);
      } else if (r === 6 || c === 6) {
        grid.push((r + c) % 2 === 0);
      } else {
        const hash =
          (seed.charCodeAt((r * 7 + c * 13) % seed.length) + r * 31 + c * 17) %
          7;
        grid.push(hash === 0 || hash === 2 || hash === 5);
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${cells * 10} ${cells * 10}`}
      className="h-full w-full"
      role="img"
      aria-label={`Mã QR chuyển khoản ${seed}`}
    >
      <rect width={cells * 10} height={cells * 10} fill="#FFFFFF" />
      {grid.map((filled, i) => {
        if (!filled) return null;
        const x = (i % cells) * 10;
        const y = Math.floor(i / cells) * 10;
        return (
          <rect
            key={i}
            x={x + 1}
            y={y + 1}
            width={8}
            height={8}
            rx={1.5}
            fill="#2A221B"
          />
        );
      })}
    </svg>
  );
}

export function WeddingGift({ onToast }: WeddingGiftProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeQr, setActiveQr] = useState<BankGiftInfo | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!activeQr) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveQr(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeQr]);

  const handleCopyAccount = async (gift: BankGiftInfo) => {
    const ok = await copyToClipboard(gift.accountNumber);
    if (ok) {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      setCopiedId(gift.id);
      onToast(`Đã sao chép số tài khoản ${gift.holderName}`);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copyTimerRef.current = null;
      }, 2400);
    } else {
      onToast("Không thể sao chép tự động, vui lòng chọn số tài khoản.");
    }
  };

  return (
    <section id="gift" className="bg-[#F3EDE3] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          kicker="Hộp Mừng Cưới"
          title="Gửi Trao Yêu Thương"
          subtitle="Sự hiện diện của bạn đã là món quà tuyệt vời nhất. Nếu bạn ở xa muốn gửi mừng cưới, thông tin chi tiết được đính kèm bên dưới."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {BANK_GIFTS.map((gift, idx) => {
            const isCopied = copiedId === gift.id;
            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: idx * 0.14 }}
                className="wedding-card flex flex-col items-center p-7 text-center sm:p-9"
              >
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6533] uppercase">
                  {gift.sideLabel}
                </p>

                <motion.button
                  type="button"
                  onClick={() => setActiveQr(gift)}
                  aria-label={`Phóng to mã QR ${gift.sideLabel}`}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                  className="group relative mt-6 h-40 w-40 cursor-pointer overflow-hidden rounded-xl border border-[#DFC59B] bg-white p-3 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6533]"
                >
                  <img
                    src={gift.qrCodeUrl}
                    alt={`Mã QR chuyển khoản ${gift.sideLabel}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-[#2A221B]/85 py-1 text-[11px] font-medium text-[#FAF7F2] opacity-0 transition-opacity group-hover:opacity-100">
                    <QrCode className="h-3 w-3" />
                    Phóng to QR
                  </span>
                </motion.button>

                <h3 className="font-display mt-5 text-2xl font-semibold text-[#2A221B]">
                  {gift.holderName}
                </h3>
                <p className="mt-1 text-sm text-[#6C5F53]">{gift.bankName}</p>
                <p className="mt-2 font-mono text-base font-semibold tracking-wider tabular-nums text-[#2A221B]">
                  {gift.accountNumber}
                </p>
                {/* <p className="mt-2 text-xs text-[#6C5F53]">{gift.note}</p> */}

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(gift)}
                    className="wedding-btn-primary cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#DFC59B]" />
                        Đã sao chép
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Sao chép số tài khoản
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveQr(gift)}
                    className="wedding-btn-outline cursor-pointer"
                  >
                    <QrCode className="h-4 w-4" />
                    Mở mã QR
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Enlarged QR Modal */}
      <AnimatePresence>
        {activeQr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveQr(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1713]/75 px-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Mã QR ${activeQr.sideLabel}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-[#DFC59B] bg-[#FAF7F2] p-7 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveQr(null)}
                aria-label="Đóng hộp thoại mã QR"
                className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6C5F53] hover:bg-[#EAE0D0] hover:text-[#2A221B]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-xs font-medium tracking-[0.2em] text-[#8A6533] uppercase">
                {activeQr.sideLabel}
              </p>
              <h4 className="font-display mt-2 text-2xl font-semibold text-[#2A221B]">
                {activeQr.holderName}
              </h4>

              <div className="mx-auto mt-5 h-56 w-56 rounded-xl border border-[#E5DAC9] bg-white p-4 shadow-sm">
                <img
                  src={activeQr.qrCodeUrl}
                  alt={`Mã QR chuyển khoản ${activeQr.sideLabel}`}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mt-4 text-sm text-[#6C5F53]">{activeQr.bankName}</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#2A221B]">
                {activeQr.accountNumber}
              </p>

              <button
                type="button"
                onClick={() => handleCopyAccount(activeQr)}
                className="wedding-btn-primary mt-5 w-full cursor-pointer"
              >
                {copiedId === activeQr.id ? (
                  <>
                    <Check className="h-4 w-4 text-[#DFC59B]" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Sao chép số tài khoản
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

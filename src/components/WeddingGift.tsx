import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  Download,
  Info,
  Landmark,
  QrCode,
  Wallet,
  X,
  AlertCircle,
} from "lucide-react";

import { BANK_GIFTS, type BankGiftInfo } from "../data/weddingData";
import { copyToClipboard } from "../utils/clipboard";
import { SectionHeading } from "./SectionHeading";

interface WeddingGiftProps {
  onToast: (message: string) => void;
}

type PaymentMethod = "momo" | "zalopay" | "bank" | null;

interface BankApp {
  id: string;
  name: string;
  shortName: string;
}

const BANK_APPS: BankApp[] = [
  { id: "vcb", name: "Vietcombank Digibank", shortName: "VCB" },
  { id: "mb", name: "MB Bank", shortName: "MB" },
  { id: "bidv", name: "BIDV SmartBanking", shortName: "BIDV" },
  { id: "tcb", name: "Techcombank Mobile", shortName: "TCB" },
  { id: "acb", name: "ACB ONE", shortName: "ACB" },
  { id: "icb", name: "VietinBank iPay", shortName: "ICB" },
  { id: "vpb", name: "VPBank NEO", shortName: "VP" },
  { id: "tpb", name: "TPBank Mobile", shortName: "TP" },
  { id: "ocb", name: "OCB OMNI", shortName: "OCB" },
  { id: "vba", name: "Agribank Plus", shortName: "AGR" },
  { id: "vib-2", name: "MyVIB", shortName: "VIB" },
  { id: "lpb", name: "LPBank", shortName: "LPB" },
  { id: "shb", name: "SHB SAHA", shortName: "SHB" },
];

const formatMoney = (value: string) => {
  const amount = Number(value);

  if (!value || !Number.isFinite(amount)) return "";

  return new Intl.NumberFormat("vi-VN").format(amount) + " đ";
};

export function WeddingGift({ onToast }: WeddingGiftProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeQr, setActiveQr] = useState<BankGiftInfo | null>(null);
  const [transferGift, setTransferGift] = useState<BankGiftInfo | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [transferAmount, setTransferAmount] = useState("");
  const [selectedBank, setSelectedBank] = useState<BankApp | null>(null);
  const [amountError, setAmountError] = useState("");

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Lock body scroll and support Escape
  useEffect(() => {
    if (!activeQr && !transferGift) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveQr(null);
        setTransferGift(null);
        setPaymentMethod(null);
        setSelectedBank(null);
        setAmountError("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeQr, transferGift]);

  // Copy bank account
  const handleCopyAccount = async (gift: BankGiftInfo) => {
    const success = await copyToClipboard(gift.accountNumber);

    if (!success) {
      onToast("Không thể sao chép tự động, vui lòng chọn số tài khoản.");
      return;
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    setCopiedId(gift.id);
    onToast(`Đã sao chép số tài khoản ${gift.holderName}`);

    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 2400);
  };

  // Open payment selector
  const openTransfer = (gift: BankGiftInfo) => {
    setActiveQr(null);
    setPaymentMethod(null);
    setTransferAmount("");
    setSelectedBank(null);
    setAmountError("");
    setTransferGift(gift);
  };

  // Close payment selector
  const closeTransfer = () => {
    setTransferGift(null);
    setPaymentMethod(null);
    setSelectedBank(null);
    setAmountError("");
  };

  // Download QR image
  const handleDownloadQr = (gift: BankGiftInfo) => {
    if (!gift.qrCodeUrl) {
      onToast("Không tìm thấy ảnh mã QR.");
      return;
    }

    const link = document.createElement("a");
    link.href = gift.qrCodeUrl;
    link.download = `ma-qr-${gift.id}.png`;
    link.rel = "noopener";

    document.body.appendChild(link);
    link.click();
    link.remove();

    onToast("Đã yêu cầu tải ảnh QR.");
  };

  // Create VietQR payment URL
  const buildBankPaymentUrl = (
    gift: BankGiftInfo,
    appId: string,
  ): string | null => {
    const amount = Number(transferAmount);

    if (!transferAmount.trim()) {
      setAmountError("Vui lòng nhập số tiền muốn mừng cưới.");
      onToast("Bạn chưa nhập số tiền chuyển khoản.");
      return null;
    }

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      setAmountError("Số tiền không hợp lệ. Vui lòng kiểm tra lại.");
      onToast("Số tiền chuyển khoản không hợp lệ.");
      return null;
    }

    if (!gift.bankCode) {
      onToast("Không tìm thấy mã ngân hàng của người nhận.");
      return null;
    }

    const params = new URLSearchParams({
      app: appId,
      ba: `${gift.accountNumber}@${gift.bankCode.toLowerCase()}`,
      am: String(amount),
      tn: gift.note || "Chuc mung dam cuoi",
      bn: gift.holderName,
      url: window.location.href,
    });

    return `https://dl.vietqr.io/pay?${params.toString()}`;
  };

  // Confirm bank transfer
  const handleBankTransfer = () => {
    if (!transferGift || !selectedBank) {
      onToast("Vui lòng chọn ngân hàng trước.");
      return;
    }

    const paymentUrl = buildBankPaymentUrl(transferGift, selectedBank.id);

    if (!paymentUrl) return;

    window.location.assign(paymentUrl);
  };

  return (
    <section id="gift" className="bg-[#F3EDE3] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          kicker="Hộp Mừng Cưới"
          title="Gửi Trao Yêu Thương"
          subtitle="Sự hiện diện của bạn đã là món quà tuyệt vời nhất. Nếu bạn ở xa muốn gửi mừng cưới, thông tin chi tiết được đính kèm bên dưới."
        />

        {/* BANK CARDS */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {BANK_GIFTS.map((gift, index) => {
            const isCopied = copiedId === gift.id;

            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                className="wedding-card flex flex-col items-center p-6 text-center sm:p-9"
              >
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A6533]">
                  {gift.sideLabel}
                </p>

                <motion.button
                  type="button"
                  onClick={() => setActiveQr(gift)}
                  aria-label={`Phóng to mã QR ${gift.sideLabel}`}
                  whileHover={{ scale: 1.035 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative mt-6 h-44 w-44 cursor-pointer overflow-hidden rounded-xl border border-[#DFC59B] bg-white p-3 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6533] sm:h-48 sm:w-48"
                >
                  <img
                    src={gift.qrCodeUrl}
                    alt={`Mã QR chuyển khoản ${gift.sideLabel}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-contain"
                  />

                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-[#2A221B]/85 py-2 text-[11px] font-medium text-[#FAF7F2] opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                    <QrCode className="h-3 w-3" />
                    Phóng to mã QR
                  </span>
                </motion.button>

                <h3 className="font-display mt-6 text-xl font-semibold text-[#2A221B] sm:text-2xl">
                  {gift.holderName}
                </h3>

                <p className="mt-1 text-sm text-[#6C5F53]">{gift.bankName}</p>

                <p className="mt-3 select-all font-mono text-base font-semibold tracking-wider text-[#2A221B] sm:text-lg">
                  {gift.accountNumber}
                </p>

                {gift.branch && (
                  <p className="mt-1 text-xs text-[#8A8177]">{gift.branch}</p>
                )}

                {gift.note && (
                  <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#6C5F53]">
                    {gift.note}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => openTransfer(gift)}
                  className="mt-7 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8A6533] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#6F502A] hover:shadow-lg active:scale-[0.98]"
                >
                  <Wallet className="h-5 w-5" />
                  Chuyển khoản ngay
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="mt-3 grid w-full grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(gift)}
                    className="wedding-btn-outline flex min-h-11 items-center justify-center gap-2 px-3 text-xs sm:text-sm"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#8A6533]" />
                        Đã sao chép
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Sao chép STK
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveQr(gift)}
                    className="wedding-btn-outline flex min-h-11 items-center justify-center gap-2 px-3 text-xs sm:text-sm"
                  >
                    <QrCode className="h-4 w-4" />
                    Xem mã QR
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* PAYMENT MODAL */}
      <AnimatePresence>
        {transferGift && (
          <motion.div
            key="transfer-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeTransfer}
            className="fixed inset-0 z-[70] flex items-end justify-center bg-[#1D1713]/75 backdrop-blur-sm sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Chọn phương thức chuyển khoản"
          >
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 35 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] border border-[#DFC59B] bg-[#FAF7F2] p-5 pb-[calc(env(safe-area-inset-bottom)+24px)] shadow-2xl sm:max-w-lg sm:rounded-2xl sm:p-7"
            >
              {/* HEADER */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8A6533]">
                    WEDDING GIFT
                  </p>

                  <h3 className="font-display mt-1 text-xl font-semibold text-[#2A221B] sm:text-2xl">
                    {paymentMethod
                      ? "Thông tin chuyển khoản"
                      : "Chọn phương thức"}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeTransfer}
                  aria-label="Đóng"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EAE0D0] text-[#6C5F53] transition-colors hover:bg-[#DFC59B] hover:text-[#2A221B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* RECIPIENT */}
              <div className="mt-5 rounded-xl border border-[#E5DAC9] bg-white p-4">
                <p className="text-[10px] font-medium uppercase tracking-widest text-[#8A6533]">
                  Người nhận
                </p>

                <p className="mt-1 font-semibold text-[#2A221B]">
                  {transferGift.holderName}
                </p>

                <p className="mt-1 text-xs text-[#6C5F53]">
                  {transferGift.bankName}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="font-mono text-sm font-semibold tracking-wide text-[#2A221B]">
                    {transferGift.accountNumber}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleCopyAccount(transferGift)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#8A6533] hover:text-[#6F502A]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Sao chép
                  </button>
                </div>
              </div>

              {/* METHOD SELECTION */}
              {!paymentMethod && (
                <>
                  <p className="mt-6 text-sm leading-relaxed text-[#6C5F53]">
                    Chọn ứng dụng bạn đang sử dụng để gửi tiền mừng cưới trực
                    tiếp đến tài khoản {transferGift.bankName}.
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("momo")}
                      className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-[#E5DAC9] bg-white p-4 text-left transition-all hover:border-[#A50064] hover:bg-[#FFF7FB] active:scale-[0.99]"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A50064] text-2xl font-bold text-white">
                        M
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#2A221B]">MoMo</p>
                        <p className="mt-1 text-xs text-[#6C5F53]">
                          Quét mã VietQR bằng ví MoMo
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-[#B69B7D]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("zalopay")}
                      className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-[#E5DAC9] bg-white p-4 text-left transition-all hover:border-[#0878E8] hover:bg-[#F5FAFF] active:scale-[0.99]"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0878E8] text-2xl font-bold text-white">
                        Z
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#2A221B]">ZaloPay</p>
                        <p className="mt-1 text-xs text-[#6C5F53]">
                          Quét QR hoặc chọn ảnh từ thư viện
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-[#B69B7D]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("bank")}
                      className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-[#E5DAC9] bg-white p-4 text-left transition-all hover:border-[#16865B] hover:bg-[#F5FBF7] active:scale-[0.99]"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#16865B] text-white">
                        <Landmark className="h-6 w-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#2A221B]">
                          Ngân hàng / VietQR
                        </p>
                        <p className="mt-1 text-xs text-[#6C5F53]">
                          Chọn ứng dụng ngân hàng để chuyển tiền
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-[#B69B7D]" />
                    </button>
                  </div>

                  <div className="mt-5 flex gap-2 rounded-xl bg-[#F3EDE3] p-3">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6533]" />
                    <p className="text-[11px] leading-relaxed text-[#6C5F53]">
                      Vui lòng kiểm tra kỹ thông tin người nhận trước khi xác
                      nhận giao dịch.
                    </p>
                  </div>
                </>
              )}

              {/* MOMO */}
              {paymentMethod === "momo" && (
                <div className="mt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A50064] text-xl font-bold text-white">
                      M
                    </div>
                    <div>
                      <p className="font-semibold text-[#2A221B]">
                        Chuyển tiền bằng MoMo
                      </p>
                      <p className="text-xs text-[#6C5F53]">
                        Sử dụng mã VietQR ngân hàng
                      </p>
                    </div>
                  </div>

                  {transferGift.qrCodeUrl && (
                    <div className="mx-auto mt-5 w-fit rounded-2xl border border-[#E5DAC9] bg-white p-3 shadow-sm">
                      <img
                        src={transferGift.qrCodeUrl}
                        alt="VietQR chuyển khoản qua MoMo"
                        className="h-52 w-52 object-contain"
                        decoding="async"
                      />
                    </div>
                  )}

                  <div className="mt-5 rounded-xl bg-[#F3EDE3] p-4">
                    <p className="text-sm font-semibold text-[#2A221B]">
                      Các bước thực hiện
                    </p>
                    <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#6C5F53]">
                      <li>01. Mở ứng dụng MoMo trên điện thoại.</li>
                      <li>02. Chọn tính năng Quét mã QR chuyển tiền.</li>
                      <li>
                        03. Quét mã VietQR hoặc chọn ảnh QR từ thư viện nếu ứng
                        dụng hỗ trợ.
                      </li>
                      <li>
                        04. Nhập số tiền, kiểm tra người nhận và xác nhận giao
                        dịch.
                      </li>
                    </ol>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownloadQr(transferGift)}
                    className="mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#A50064] px-5 py-3 text-sm font-semibold text-white hover:bg-[#850050]"
                  >
                    <Download className="h-4 w-4" />
                    Tải ảnh QR để quét
                  </button>
                </div>
              )}

              {/* ZALOPAY */}
              {paymentMethod === "zalopay" && (
                <div className="mt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0878E8] text-xl font-bold text-white">
                      Z
                    </div>
                    <div>
                      <p className="font-semibold text-[#2A221B]">
                        Chuyển tiền bằng ZaloPay
                      </p>
                      <p className="text-xs text-[#6C5F53]">
                        Quét VietQR từ ứng dụng
                      </p>
                    </div>
                  </div>

                  {transferGift.qrCodeUrl && (
                    <div className="mx-auto mt-5 w-fit rounded-2xl border border-[#E5DAC9] bg-white p-3 shadow-sm">
                      <img
                        src={transferGift.qrCodeUrl}
                        alt="VietQR chuyển khoản qua ZaloPay"
                        className="h-52 w-52 object-contain"
                        decoding="async"
                      />
                    </div>
                  )}

                  <div className="mt-5 rounded-xl bg-[#F3EDE3] p-4">
                    <p className="text-sm font-semibold text-[#2A221B]">
                      Các bước thực hiện
                    </p>
                    <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#6C5F53]">
                      <li>01. Mở ZaloPay hoặc Zalo trên điện thoại.</li>
                      <li>02. Chọn chức năng Quét mã QR.</li>
                      <li>03. Chọn hình ảnh QR đã lưu hoặc quét trực tiếp.</li>
                      <li>
                        04. Kiểm tra người nhận, nhập số tiền và xác nhận chuyển
                        khoản.
                      </li>
                    </ol>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownloadQr(transferGift)}
                    className="mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0878E8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0864C4]"
                  >
                    <Download className="h-4 w-4" />
                    Tải ảnh QR để quét
                  </button>
                </div>
              )}

              {/* BANK / VIETQR */}
              {paymentMethod === "bank" && (
                <div className="mt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16865B] text-white">
                      <Landmark className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#2A221B]">
                        Chọn ngân hàng
                      </p>
                      <p className="text-xs text-[#6C5F53]">
                        Mở ứng dụng ngân hàng qua VietQR
                      </p>
                    </div>
                  </div>

                  {/* AMOUNT */}
                  <div className="mt-5">
                    <label
                      htmlFor="wedding-transfer-amount"
                      className="mb-2 block text-sm font-semibold text-[#2A221B]"
                    >
                      Số tiền muốn mừng (VNĐ)
                    </label>

                    <input
                      id="wedding-transfer-amount"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      value={transferAmount}
                      onChange={(event) => {
                        setTransferAmount(
                          event.target.value.replace(/\D/g, ""),
                        );
                        setAmountError("");
                      }}
                      placeholder="1000000"
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-semibold text-[#2A221B] outline-none transition-colors placeholder:font-normal placeholder:text-[#B8ADA0] ${
                        amountError
                          ? "border-red-500 focus:ring-2 focus:ring-red-200"
                          : "border-[#DFC59B] focus:border-[#8A6533] focus:ring-2 focus:ring-[#DFC59B]/40"
                      }`}
                    />

                    {transferAmount && (
                      <p className="mt-2 text-xs font-medium text-[#8A6533]">
                        {formatMoney(transferAmount)}
                      </p>
                    )}

                    <AnimatePresence>
                      {amountError && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="mt-2 flex items-center gap-2 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          {amountError}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* BANK APPS */}
                  <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wider text-[#8A6533]">
                    Ứng dụng ngân hàng
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {BANK_APPS.map((app) => {
                      const isSelected = selectedBank?.id === app.id;

                      return (
                        <button
                          type="button"
                          key={app.id}
                          onClick={() => setSelectedBank(app)}
                          aria-pressed={isSelected}
                          className={`group flex min-h-[70px] cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-all active:scale-[0.98] ${
                            isSelected
                              ? "border-[#8A6533] bg-[#F3EDE3] ring-2 ring-[#DFC59B]/50"
                              : "border-[#E5DAC9] bg-white hover:border-[#B69B7D] hover:bg-[#F5EFE6]"
                          }`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3EDE3] text-[11px] font-bold text-[#8A6533]">
                            {app.shortName}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold leading-snug text-[#2A221B]">
                              {app.name}
                            </p>
                            <p className="mt-1 text-[10px] text-[#8A8177]">
                              {isSelected
                                ? "Đã chọn ngân hàng"
                                : "Chọn ngân hàng"}
                            </p>
                          </div>

                          {isSelected ? (
                            <Check className="h-4 w-4 shrink-0 text-[#8A6533]" />
                          ) : (
                            <ChevronRight className="h-4 w-4 shrink-0 text-[#B69B7D]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* SELECTED BANK AND CONFIRM BUTTON */}
                  <AnimatePresence>
                    {selectedBank && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        className="mt-5"
                      >
                        <div className="rounded-xl border border-[#DFC59B] bg-white p-4">
                          <p className="text-xs text-[#8A8177]">
                            Ngân hàng đã chọn
                          </p>
                          <p className="mt-1 font-semibold text-[#2A221B]">
                            {selectedBank.name}
                          </p>
                          <p className="mt-2 text-xs text-[#6C5F53]">
                            Số tiền chuyển khoản:{" "}
                            <span className="font-semibold text-[#8A6533]">
                              {transferAmount
                                ? formatMoney(transferAmount)
                                : "Chưa nhập số tiền"}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleBankTransfer}
                          className="mt-4 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8A6533] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#6F502A] hover:shadow-lg active:scale-[0.98]"
                        >
                          <Wallet className="h-5 w-5" />
                          Chuyển tiền ngay
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 flex gap-2 rounded-xl bg-[#F3EDE3] p-3">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6533]" />
                    <p className="text-[11px] leading-relaxed text-[#6C5F53]">
                      Liên kết VietQR sẽ mở ứng dụng ngân hàng được chọn. Khả
                      năng tự điền thông tin tùy từng ứng dụng. Luôn kiểm tra
                      tên người nhận, số tài khoản và số tiền trước khi xác
                      nhận.
                    </p>
                  </div>
                </div>
              )}

              {/* BACK BUTTON */}
              {paymentMethod && (
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod(null);
                    setSelectedBank(null);
                    setAmountError("");
                  }}
                  className="mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DFC59B] px-5 py-3 text-sm font-medium text-[#6C5F53] transition-colors hover:bg-[#F3EDE3]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Quay lại chọn phương thức
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ENLARGED QR MODAL */}
      <AnimatePresence>
        {activeQr && (
          <motion.div
            key="qr-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveQr(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1D1713]/80 px-4 py-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Mã QR ${activeQr.sideLabel}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-full w-full max-w-sm overflow-y-auto rounded-2xl border border-[#DFC59B] bg-[#FAF7F2] p-6 text-center shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setActiveQr(null)}
                aria-label="Đóng hộp thoại mã QR"
                className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6C5F53] transition-colors hover:bg-[#EAE0D0] hover:text-[#2A221B]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A6533]">
                {activeQr.sideLabel}
              </p>

              <h4 className="font-display mt-2 text-xl font-semibold text-[#2A221B] sm:text-2xl">
                {activeQr.holderName}
              </h4>

              {activeQr.qrCodeUrl && (
                <div className="mx-auto mt-5 flex w-fit items-center justify-center rounded-xl border border-[#E5DAC9] bg-white p-3 shadow-sm">
                  <img
                    src={activeQr.qrCodeUrl}
                    alt={`Mã QR chuyển khoản ${activeQr.sideLabel}`}
                    className="h-56 w-56 object-contain"
                    decoding="async"
                    draggable={false}
                  />
                </div>
              )}

              <p className="mt-4 text-sm text-[#6C5F53]">{activeQr.bankName}</p>

              <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#2A221B]">
                {activeQr.accountNumber}
              </p>

              <button
                type="button"
                onClick={() => handleCopyAccount(activeQr)}
                className="wedding-btn-primary mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2"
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

              <button
                type="button"
                onClick={() => handleDownloadQr(activeQr)}
                className="wedding-btn-outline mt-3 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" />
                Tải ảnh mã QR
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
